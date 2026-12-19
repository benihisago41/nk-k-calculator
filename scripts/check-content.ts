import {
  calculatorCatalog,
  inputSchemas,
} from "../packages/calculators/src/catalog.generated";
import { engineImports } from "../packages/calculators/src/engine-imports.generated";
import { packCatalog } from "../packages/calculators/src/packs.generated";
import { lessonImports } from "../packages/content/src/lessons.generated";
import {
  calculatorArtIds,
  operationIconIds,
} from "../packages/dom-ui/src/components/art";
import { en } from "../packages/i18n/src/en";
import { ja } from "../packages/i18n/src/ja/catalog";
import { topicMessageImports as japaneseTopicMessageImports } from "../packages/i18n/src/ja/topics/index.generated";
import { jaUi } from "../packages/i18n/src/ja/ui";
import { defaultLocale, supportedLocales } from "../packages/i18n/src/locales";
import { topicMessageImports } from "../packages/i18n/src/topics/index.generated";
import { ui } from "../packages/i18n/src/ui";
import {
  checkLocaleCoverage,
  findHardcodedUiStrings,
  validateContent,
} from "./content-validation";

const uiSources = [
  "packages/dom-ui/src/components/**/*.tsx",
  "packages/dom-ui/src/topics/**/view.tsx",
  "apps/desktop/src/shell/**/*.tsx",
  "apps/desktop/src/quick/**/*.tsx",
  "apps/web/src/layouts/**/*.astro",
  "apps/web/src/components/**/*.astro",
  "apps/web/src/pages/index.astro",
];
const sourceFiles = (
  await Promise.all(
    uiSources.map(async (pattern) => {
      const paths = [
        ...new Bun.Glob(pattern).scanSync({ cwd: `${import.meta.dir}/..` }),
      ];
      return Promise.all(
        paths.map(async (path) => ({
          path,
          source: await Bun.file(`${import.meta.dir}/../${path}`).text(),
        })),
      );
    }),
  )
).flat();

const [lessons, engines, topics, japaneseTopics] = await Promise.all([
  Promise.all(
    Object.entries(lessonImports).map(
      async ([id, load]) => [id, (await load()).lesson] as const,
    ),
  ),
  Promise.all(
    Object.entries(engineImports).map(async ([id, load]) => {
      const engine = await load();
      return [
        id,
        {
          operations: Object.values(engine.operationDescriptors),
          errorCodes: engine.errorCodes,
        },
      ] as const;
    }),
  ),
  Promise.all(
    Object.entries(topicMessageImports).map(
      async ([id, load]) => [id, (await load()).messages] as const,
    ),
  ),
  Promise.all(
    Object.entries(japaneseTopicMessageImports).map(
      async ([id, load]) => [id, (await load()).messages] as const,
    ),
  ),
]);
const errors = validateContent({
  catalog: calculatorCatalog,
  schemas: inputSchemas,
  lessons: Object.fromEntries(lessons),
  topicMessages: Object.fromEntries(topics),
  operations: Object.fromEntries(
    engines.map(([id, engine]) => [id, engine.operations]),
  ),
  errorCodes: Object.fromEntries(
    engines.map(([id, engine]) => [id, engine.errorCodes]),
  ),
  catalogMessages: en,
});
const packMessages: Readonly<Record<string, string>> = { ...en, ...ui };
for (const pack of packCatalog) {
  for (const key of [pack.titleKey, pack.descriptionKey])
    if (!packMessages[key])
      errors.push(`${pack.id}: missing pack message ${key}`);
}
for (const item of calculatorCatalog)
  if (!calculatorArtIds.has(item.id))
    errors.push(`${item.id}: missing custom tile art`);
for (const [id, engine] of engines)
  for (const operation of engine.operations)
    if (!operationIconIds.has(operation.id))
      errors.push(`${id}: missing operation icon ${operation.id}`);
errors.push(
  ...checkLocaleCoverage({
    defaultLocale,
    supportedLocales,
    catalogs: {
      [defaultLocale]: { ui, catalog: en, topics: Object.fromEntries(topics) },
      ja: { ui: jaUi, catalog: ja, topics: Object.fromEntries(japaneseTopics) },
    },
  }),
  ...findHardcodedUiStrings(sourceFiles),
);

const placeholders = (text: string) =>
  [...text.matchAll(/\{([A-Za-z][A-Za-z0-9_.-]*)\}/g)]
    .map((match) => match[1])
    .sort()
    .join("|");

function checkJapaneseMessages(
  label: string,
  english: Readonly<Record<string, string>>,
  japanese: Readonly<Record<string, string>>,
) {
  for (const key of Object.keys(english)) {
    const original = english[key];
    const translated = japanese[key];
    if (original === undefined || translated === undefined) continue;
    if (!translated.trim())
      errors.push(`${label}: empty Japanese message ${key}`);
    if (placeholders(original) !== placeholders(translated))
      errors.push(`${label}: Japanese placeholder mismatch ${key}`);
    // Formula notation and unit symbols may remain unchanged, but prose may not.
    if (
      original === translated &&
      /[A-Za-z]{3,}(?:\s+[A-Za-z]{2,}){3,}/.test(original)
    )
      errors.push(`${label}: untranslated English prose ${key}`);
  }
  for (const key of Object.keys(japanese))
    if (!(key in english))
      errors.push(`${label}: unexpected Japanese key ${key}`);
}

checkJapaneseMessages("catalog", en, ja);
checkJapaneseMessages("interface", ui, jaUi);
const jaTopicsById = Object.fromEntries(japaneseTopics);
for (const [id, english] of topics)
  checkJapaneseMessages(id, english, jaTopicsById[id] ?? {});
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    `Content, schemas, translations, stable IDs and links valid for ${calculatorCatalog.length} calculator(s).`,
  );
