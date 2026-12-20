/** Inputs and number parsing shared by the Japanese payroll calculators. */
import type { FieldDescriptor } from "../contracts";
import { parseCanonicalDecimal } from "../numeric/decimal";
import { parseCurrencyMinorUnits } from "../numeric/money";
import { type HealthShare, kyokaiShare, SHARE_SCALE } from "./insurance";
import { type Business, businesses, prefectures } from "./rates";
import type { Household } from "./tax";

/** Long-term care insurance is withheld from pay only in the middle group. */
export const ages = ["under-40", "from-40-to-64", "from-65-to-69"] as const;

/** Yen in every build: the premium tables and tax brackets exist only in yen. */
export const yenField = (id: string, labelKey: string, defaultValue: string) =>
  ({
    id,
    labelKey,
    unitKey: "unit.yen",
    sign: "nonnegative",
    defaultValue,
    input: "decimal",
  }) as const satisfies FieldDescriptor;

export const businessField = {
  id: "business",
  labelKey: "japan-payroll.field.business",
  defaultValue: "general",
  input: "choice",
  choices: businesses.map((id) => ({
    id,
    labelKey: `japan-payroll.business.${id}`,
  })),
} as const satisfies FieldDescriptor;

export const kyokaiFields = [
  {
    id: "prefecture",
    labelKey: "japan-payroll.field.prefecture",
    defaultValue: "tokyo",
    input: "choice",
    choices: prefectures.map((id) => ({
      id,
      labelKey: `japan-payroll.prefecture.${id}`,
    })),
  },
  {
    id: "age",
    labelKey: "japan-payroll.field.age",
    defaultValue: "under-40",
    input: "choice",
    choices: ages.map((id) => ({ id, labelKey: `japan-payroll.age.${id}` })),
  },
] as const satisfies readonly FieldDescriptor[];

const shareField = (id: "healthRate" | "careRate", defaultValue: string) =>
  ({
    id,
    labelKey: `japan-payroll.field.${id}`,
    unitKey: "unit.percent",
    sign: "nonnegative",
    defaultValue,
    input: "decimal",
  }) as const satisfies FieldDescriptor;
export const unionFields = [
  shareField("healthRate", "4.925"),
  shareField("careRate", "0"),
] as const;

export const dependentIds = ["under16", "from16", "from19", "from23"] as const;
export const householdFields: readonly FieldDescriptor[] = [
  {
    id: "spouse",
    labelKey: "japan-payroll.field.spouse",
    defaultValue: "without",
    input: "choice",
    choices: ["without", "with"].map((id) => ({
      id,
      labelKey: `japan-payroll.spouse.${id}`,
    })),
  },
  ...dependentIds.map(
    (id) =>
      ({
        id,
        labelKey: `japan-payroll.field.${id}`,
        unitKey: "japan-payroll.unit.people",
        defaultValue: "0",
        input: "integer",
      }) as const,
  ),
];

export type Fields = Readonly<Record<string, string | undefined>>;
export type Parsed<Value> =
  | { ok: true; value: Value }
  | { ok: false; field: string };

export function parseYen(
  fields: Fields,
  id: string,
  options: { positive?: boolean } = {},
): Parsed<bigint> {
  const parsed = parseCurrencyMinorUnits(fields[id] ?? "", "JPY", options);
  return parsed.ok
    ? { ok: true, value: parsed.cents }
    : { ok: false, field: id };
}

const percentUnit = SHARE_SCALE / 100n;

/** A percentage from 0 to 20 with up to five decimal places, on the share scale. */
function parseShare(text: string): bigint | null {
  const parsed = parseCanonicalDecimal(text);
  if (!parsed.ok || parsed.value.isNegative() || parsed.value.gt(20))
    return null;
  const scaled = parsed.value.mul(percentUnit.toString());
  return scaled.isInteger() ? BigInt(scaled.toFixed(0)) : null;
}

/** Percent text for a share, such as "4.925". */
export function percentText(value: bigint): string {
  const fraction = (value % percentUnit)
    .toString()
    .padStart(5, "0")
    .replace(/0+$/, "");
  return `${value / percentUnit}${fraction ? `.${fraction}` : ""}`;
}

/** The employee's health and care rates, published or entered by hand. */
export function parseHealthShare(
  fields: Fields,
  insurer: "kyokai" | "union",
): Parsed<HealthShare> {
  if (insurer === "union") {
    const health = parseShare(fields.healthRate ?? "");
    if (health === null) return { ok: false, field: "healthRate" };
    const care = parseShare(fields.careRate ?? "");
    if (care === null) return { ok: false, field: "careRate" };
    return { ok: true, value: { health, care } };
  }
  const prefecture = prefectures.find((id) => id === fields.prefecture);
  if (!prefecture) return { ok: false, field: "prefecture" };
  const age = ages.find((id) => id === fields.age);
  if (!age) return { ok: false, field: "age" };
  return { ok: true, value: kyokaiShare(prefecture, age === "from-40-to-64") };
}

export function parseBusiness(fields: Fields): Parsed<Business> {
  const value = businesses.find((id) => id === fields.business);
  return value ? { ok: true, value } : { ok: false, field: "business" };
}

/** A whole count from 0 to the limit. */
export function parseCount(
  fields: Fields,
  id: string,
  limit: number,
): Parsed<bigint> {
  const text = fields[id] ?? "";
  return /^\d{1,3}$/.test(text) && Number(text) <= limit
    ? { ok: true, value: BigInt(text) }
    : { ok: false, field: id };
}

export function parseHousehold(fields: Fields): Parsed<Household> {
  if (fields.spouse !== "with" && fields.spouse !== "without")
    return { ok: false, field: "spouse" };
  const people = { under16: 0n, from16: 0n, from19: 0n, from23: 0n };
  for (const id of dependentIds) {
    const count = parseCount(fields, id, 20);
    if (!count.ok) return count;
    people[id] = count.value;
  }
  return { ok: true, value: { spouse: fields.spouse === "with", ...people } };
}

export const yen = (value: bigint) =>
  ({ kind: "decimal", value: value.toString() }) as const;
