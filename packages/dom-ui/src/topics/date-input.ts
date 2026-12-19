import { civilDate } from "../../../calculators/src/runtime/civil-date";
import { halfWidthNumber } from "../number-input";

/**
 * A typed date as YYYY-MM-DD. Accepts full-width digits, 2026/1/5, 2026.1.5 and
 * 2026年1月5日 as well as the canonical form; anything else is returned as typed
 * so the engine reports it.
 */
export function canonicalDate(raw: string): string {
  const text = halfWidthNumber(raw).replaceAll("／", "/").trim();
  const match =
    /^(\d{4})([-/.])(\d{1,2})\2(\d{1,2})$/.exec(text) ??
    /^(\d{4})(年)(\d{1,2})月(\d{1,2})日$/.exec(text);
  if (!match) return text;
  const [, year, , month = "", day = ""] = match;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

/** Adapter parsing shared by the date fields of the date-time pack. */
export function parseDateField(raw: string) {
  const canonical = canonicalDate(raw);
  return canonical
    ? ({ state: "valid", canonical } as const)
    : ({ state: "incomplete" } as const);
}

/**
 * The same day in the Japanese era calendar with its fiscal year (April to
 * March): "令和8年10月11日（日）・2026年度". Null before Japan adopted the
 * Gregorian calendar in 1873, or when the text is not a date.
 */
export function japaneseDateHint(
  raw: string,
): { era: string; weekday: string; fiscalYear: string } | null {
  const date = civilDate(canonicalDate(raw));
  if (!date || date.year < 1873) return null;
  const instant = new Date(0);
  instant.setUTCFullYear(date.year, date.month - 1, date.day);
  const format = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("ja-JP-u-ca-japanese", {
      ...options,
      timeZone: "UTC",
    }).format(instant);
  return {
    era: format({
      era: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    weekday: format({ weekday: "short" }),
    fiscalYear: String(date.month >= 4 ? date.year : date.year - 1),
  };
}
