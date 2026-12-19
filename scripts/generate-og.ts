import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { OG_HEIGHT, OG_WIDTH, ogKeys } from "../apps/web/src/og";

const usage = `bun run generate:og [--url http://127.0.0.1:4321] [--keys home,bmi] [--chrome <path>]
Screenshots /og-card/<key>/ from the live Astro dev server (bun run dev:web)
into apps/web/public/og/<key>.png at ${OG_WIDTH}x${OG_HEIGHT}. Uses
agent-browser, or an installed Chrome when --chrome gives its path. Compresses
with pngquant and oxipng when they are installed.`;

let base = "http://127.0.0.1:4321";
let keys = ogKeys;
let chrome: string | undefined;
const args = process.argv.slice(2);
for (let index = 0; index < args.length; index++) {
  const flag = args[index];
  const value = args[++index];
  if (!value) throw new Error(`Missing value for ${flag}\n${usage}`);
  if (flag === "--url") base = new URL(value).href.replace(/\/$/, "");
  else if (flag === "--chrome") chrome = value;
  else if (flag === "--keys") {
    keys = value.split(",");
    const unknown = keys.filter((key) => !ogKeys.includes(key));
    if (unknown.length) throw new Error(`Unknown keys: ${unknown.join(", ")}`);
  } else throw new Error(`Unknown option: ${flag}\n${usage}`);
}

const executable = Bun.which("agent-browser");
if (!chrome && !executable)
  throw new Error(`agent-browser is not installed or on PATH\n${usage}`);
const out = join(import.meta.dir, "../apps/web/public/og");
await mkdir(out, { recursive: true });
const work = await mkdtemp(join(tmpdir(), "og-"));
// A private config and clean environment keep this off the user's own browser.
const config = join(work, "agent-browser.json");
await writeFile(config, "{}\n");
const session = `og-${process.pid}`;
const env = Object.fromEntries(
  Object.entries(process.env).filter(
    ([key]) => !key.startsWith("AGENT_BROWSER_"),
  ),
);
const run = async (command: string[]) => {
  const child = Bun.spawn(command, { env, stdout: "pipe", stderr: "pipe" });
  const [stdout, stderr, code] = await Promise.all([
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
    child.exited,
  ]);
  if (code !== 0) throw new Error(`${command[0]} failed: ${stderr || stdout}`);
};
const cli = (...rest: string[]) =>
  run([executable ?? "", "--config", config, "--session", session, ...rest]);
const pngquant = Bun.which("pngquant");
const oxipng = Bun.which("oxipng");

const finish = async (key: string, file: string) => {
  if (pngquant)
    await run([
      pngquant,
      "--force",
      "--skip-if-larger",
      "--ext",
      ".png",
      "--quality",
      "80-95",
      file,
    ]).catch(() => {});
  if (oxipng) await run([oxipng, "-q", "-o", "3", "--strip", "safe", file]);
  console.log(`og/${key}.png`);
};

/** One headless Chrome per card, each worker with its own throwaway profile. */
const withChrome = async (path: string) => {
  const queue = [...keys];
  const worker = async (_: unknown, index: number) => {
    for (let key = queue.shift(); key; key = queue.shift()) {
      const url = `${base}/og-card/${key}/`;
      const page = await fetch(url);
      if (!page.ok) throw new Error(`${url} answered ${page.status}`);
      const file = join(out, `${key}.png`);
      await run([
        path,
        "--headless=new",
        `--user-data-dir=${join(work, `profile-${index}`)}`,
        "--hide-scrollbars",
        "--force-prefers-reduced-motion",
        "--virtual-time-budget=5000",
        `--window-size=${OG_WIDTH},${OG_HEIGHT}`,
        `--screenshot=${file}`,
        url,
      ]);
      // PNG header: width and height are big-endian at bytes 16 and 20.
      const header = new DataView(await Bun.file(file).arrayBuffer());
      if (
        header.getUint32(16) !== OG_WIDTH ||
        header.getUint32(20) !== OG_HEIGHT
      )
        throw new Error(`${file} is not ${OG_WIDTH}x${OG_HEIGHT}`);
      await finish(key, file);
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
};

try {
  if (chrome) await withChrome(chrome);
  else {
    await cli("open", `${base}/og-card/${keys[0]}/`);
    await cli("set", "viewport", String(OG_WIDTH), String(OG_HEIGHT), "1");
    await cli("set", "media", "light", "reduced-motion");
    for (const key of keys) {
      await cli("open", `${base}/og-card/${key}/`);
      await cli("wait", "--fn", "document.fonts.status === 'loaded'");
      const file = join(out, `${key}.png`);
      await cli("screenshot", file);
      await finish(key, file);
    }
  }
} finally {
  if (!chrome) await cli("close").catch(() => {});
  await rm(work, { recursive: true, force: true }).catch(() => {});
}
