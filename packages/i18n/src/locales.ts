/** English is retained for the existing desktop application; the Japanese web build selects ja. */
export const defaultLocale = "en";
export const supportedLocales = ["en", "ja"] as const;
export type Locale = (typeof supportedLocales)[number];

export const localeTags: Record<Locale, string> = { en: "en-US", ja: "ja-JP" };
export const localeDirections: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  ja: "ltr",
};

declare const __OC_WEB_LOCALE__: Locale | undefined;
export const buildLocale: Locale =
  typeof __OC_WEB_LOCALE__ !== "undefined" ? __OC_WEB_LOCALE__ : defaultLocale;

export type MessageCatalog = Readonly<Record<string, string>>;

/** Message lookup that falls back to the default locale, then to the key. */
export function resolveMessage(
  catalogs: Partial<Record<Locale, MessageCatalog>>,
  locale: Locale,
  key: string,
): string {
  const own = catalogs[locale];
  if (own && Object.hasOwn(own, key)) return own[key] ?? key;
  const fallback = catalogs[defaultLocale];
  return fallback && Object.hasOwn(fallback, key)
    ? (fallback[key] ?? key)
    : key;
}

/** Keys present in the default catalog but missing from `catalog`. */
export function missingKeys(
  reference: MessageCatalog,
  catalog: MessageCatalog,
): string[] {
  return Object.keys(reference).filter((key) => !Object.hasOwn(catalog, key));
}

/** Fill `{name}` placeholders with plain string values. */
export function formatMessage(
  template: string,
  values: Readonly<Record<string, string>>,
): string {
  return template.replace(
    /\{([A-Za-z][A-Za-z0-9_.-]*)\}/g,
    (placeholder, name: string) => values[name] ?? placeholder,
  );
}
