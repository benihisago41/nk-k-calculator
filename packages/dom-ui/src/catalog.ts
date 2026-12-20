import type { CalculatorId } from "../../calculators/src/catalog.generated";
import { calculatorCatalog } from "../../calculators/src/catalog.generated";
import { calculatorPacks } from "../../calculators/src/packs.generated";
import { catalogMessages } from "../../i18n/src/en";
import { buildLocale } from "../../i18n/src/locales";

/** The project's source repository, linked from the sidebar, footer and schema. */
export const repositoryUrl =
  buildLocale === "ja"
    ? "https://github.com/benihisago41/nk-k-calculator"
    : "https://github.com/tonyzedginidze/librecalculator";

/** The creator's LinkedIn profile, linked from the sidebar card. */
export const creatorUrl = "https://www.linkedin.com/in/tokozedg";

export function calculatorRoute(id: CalculatorId): string {
  const item = calculatorCatalog.find((candidate) => candidate.id === id);
  if (!item) throw new Error(`Unknown calculator ID: ${id}`);
  return `/calculators/${item.slug}/`;
}

export const categoryOrder = [
  "math",
  "geometry",
  "units",
  "finance",
  "cooking",
  "education",
  "health",
  "construction",
  "date-time",
  "statistics",
  "physics",
] as const;
export type Category = (typeof categoryOrder)[number];

export type CatalogItem = {
  id: CalculatorId;
  packId: string;
  category: Category;
  title: string;
  description: string;
  keywords: string;
};

const displayOrder: readonly string[] = [
  "percentage",
  "percentage-change",
  "fractions",
  "area",
  "volume",
  "pythagorean",
  "unit-conversion",
  "compound-interest",
  "loan-payments",
  "tip-splitting",
];
const rank = (id: string) => {
  const index = displayOrder.indexOf(id);
  return index === -1 ? displayOrder.length : index;
};

export const catalogItems: readonly CatalogItem[] = [...calculatorCatalog]
  .sort((a, b) => rank(a.id) - rank(b.id))
  .map((item) => ({
    id: item.id,
    packId:
      (calculatorPacks as Readonly<Record<string, string>>)[item.id] ?? "core",
    category: item.category as Category,
    title: catalogMessages[item.titleKey],
    description: catalogMessages[item.descriptionKey],
    keywords: [
      item.id,
      item.category,
      ...item.searchKeys.map((k) => catalogMessages[k]),
    ].join(" "),
  }));

/** Search Japanese readings and half/full-width Latin and kana alike. */
function normalizeSearch(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (character) =>
      String.fromCharCode(character.charCodeAt(0) - 0x60),
    );
}

export function filterItems(
  items: readonly CatalogItem[],
  query: string,
  category: Category | "all" = "all",
): CatalogItem[] {
  const needle = normalizeSearch(query.trim());
  const words = needle.split(/\s+/).filter(Boolean);
  const matches = items.filter(
    (item) =>
      (category === "all" || item.category === category) &&
      words.every((word) =>
        normalizeSearch(
          `${item.title} ${item.description} ${item.keywords}`,
        ).includes(word),
      ),
  );
  if (!needle) return matches;
  // Title matches first, so "comp" finds Compound interest before a
  // description that happens to say "compare". Ties keep catalog order.
  const relevance = (item: CatalogItem) => {
    const title = normalizeSearch(item.title);
    if (title.startsWith(needle)) return 0;
    if (title.split(/[\s-]+/).some((word) => word.startsWith(needle))) return 1;
    if (title.includes(needle)) return 2;
    if (normalizeSearch(item.keywords).includes(needle)) return 3;
    return 4;
  };
  return matches
    .map((item) => ({ item, score: relevance(item) }))
    .sort((a, b) => a.score - b.score)
    .map(({ item }) => item);
}
