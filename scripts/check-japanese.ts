/**
 * Checks the Japanese web build's own contract, which the English test suite
 * cannot see: yen starting values, worked examples and the finished Japanese
 * text. The web build sets the same constant through Vite (astro.config.ts).
 */
import type { calculatorCatalog as Catalog } from "../packages/calculators/src/catalog.generated";
import type { ExamplePresenter } from "../packages/dom-ui/src/example-presentation";
import type { TopicAdapter } from "../packages/dom-ui/src/topic";

(globalThis as { __OC_WEB_LOCALE__?: string }).__OC_WEB_LOCALE__ = "ja";

const root = `${import.meta.dir}/../packages`;
const locale = "ja-JP";
const errors: string[] = [];

const { calculatorCatalog } = (await import(
  `${root}/calculators/src/catalog.generated.ts`
)) as { calculatorCatalog: typeof Catalog };
const { lessonImports } = await import(
  "../packages/content/src/lessons.generated"
);
const { topicMessageImports } = await import(
  "../packages/i18n/src/ja/topics/index.generated"
);
const { ja } = await import("../packages/i18n/src/ja/catalog");
const { jaUi } = await import("../packages/i18n/src/ja/ui");
const { moneyCurrency } = await import(
  "../packages/calculators/src/numeric/money"
);

if (moneyCurrency !== "JPY") errors.push("the Japanese build is not using yen");

/** Text that must not reach a Japanese page. */
const leftovers: readonly [string, RegExp][] = [
  ["dollar or cent wording", /\$|USD|ドル|(?<!パー)セント/],
  ["English connective", /\b(?:and|where|the|with|from|when|otherwise)\b/],
];
/** Deliberate English: cited titles and product names. */
const allowed: Readonly<Record<string, RegExp>> = {
  "calculator.bmr.description": /セントジョール/g,
  "bmr lesson.bmr.intro.body": /セントジョール/g,
  "calories-per-serving calories-per-serving.sources.body": /USDA/g,
  "fractions lesson.fractions.sources.body": /「[^」]*」/g,
  "random-number lesson.random-number.sources.body":
    /Park and Miller.*\(1988\)/g,
  "scientific lesson.scientific.sources.body": /Algebra and Trigonometry/g,
};

const withoutLinks = (text: string) =>
  text.replace(/https?:\/\/\S+/g, "").replace(/\{[A-Za-z]+\}/g, "");
/** Irrational answers are authored to more digits than an engine returns. */
const sameNumber = (a: string, b: string) =>
  a === b || Math.abs(Number(a) - Number(b)) <= Math.abs(Number(b)) * 1e-12;

function checkText(where: string, text: string) {
  const body = withoutLinks(text).replace(allowed[where] ?? /(?!)/, "");
  for (const [name, pattern] of leftovers)
    if (pattern.test(body)) errors.push(`${where}: ${name}: ${text}`);
}

for (const [key, text] of Object.entries(ja)) checkText(key, text);
for (const [key, text] of Object.entries(jaUi)) checkText(key, text);

const answerOf = (result: unknown): string | null => {
  const answer = (result as { answer?: Record<string, unknown> }).answer;
  const value = answer?.value ?? answer?.cents;
  return typeof value === "string" ? value : null;
};

for (const { id } of calculatorCatalog) {
  const messages = (await topicMessageImports[id]())
    .messages as unknown as Record<string, string>;
  for (const [key, text] of Object.entries(messages))
    checkText(`${id} ${key}`, text);

  const { adapter } = (await import(
    `${root}/dom-ui/src/topics/${id}/adapter.ts`
  )) as { adapter: TopicAdapter<unknown, string> };
  const { presentExample } = (await import(
    `${root}/dom-ui/src/topics/${id}/examples.ts`
  )) as { presentExample: ExamplePresenter };

  for (const operation of adapter.descriptors) {
    const inputs = Object.fromEntries(
      operation.fields.map((field) => [field.id, field.defaultValue]),
    );
    if (!adapter.calculate(operation.id, inputs).ok)
      errors.push(
        `${id}/${operation.id}: the starting values do not calculate`,
      );
  }

  const { lesson } = await lessonImports[id]();
  for (const block of lesson.blocks) {
    if (block.kind !== "example") continue;
    const where = `${id}/${block.id}`;
    const outcome = adapter.calculate(block.operation, { ...block.inputs });
    if (!outcome.ok) {
      errors.push(`${where}: the example does not calculate`);
      continue;
    }
    const answer = answerOf(outcome.result);
    if (answer !== null && !sameNumber(answer, block.expected))
      errors.push(`${where}: expected ${block.expected}, got ${answer}`);
    const shown = presentExample(block, locale, messages);
    if (!shown.ok) {
      errors.push(`${where}: the example is not presented`);
      continue;
    }
    const lines = [
      ...shown.fields.flatMap((field) => [field.label, field.value]),
      shown.answer,
      ...shown.working,
    ];
    for (const line of lines) {
      checkText(where, line);
      if (/\{[A-Za-z]|undefined|NaN/.test(line))
        errors.push(`${where}: unfilled text: ${line}`);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    `Yen values, examples and Japanese text valid for ${calculatorCatalog.length} calculator(s).`,
  );
