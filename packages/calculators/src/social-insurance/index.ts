import type {
  CalculationResult,
  FieldDescriptor,
  OperationDescriptor,
  WorkingArgument,
  WorkingStep,
} from "../contracts";
import {
  employmentShare,
  type HealthShare,
  insurance,
  kyokaiShare,
  pensionShare,
  SHARE_SCALE,
  standardBonus,
  standardPay,
  supportShare,
} from "../japan-payroll/insurance";
import { businesses, prefectures } from "../japan-payroll/rates";
import { parseCanonicalDecimal } from "../numeric/decimal";
import { parseCurrencyMinorUnits } from "../numeric/money";

/** Long-term care insurance is withheld from pay only in the middle group. */
export const ages = ["under-40", "from-40-to-64", "from-65-to-69"] as const;

export type Input = {
  operation: "kyokai-monthly" | "kyokai-bonus" | "union-monthly";
  pay: string;
  business: string;
  prefecture?: string;
  age?: string;
  healthRate?: string;
  careRate?: string;
};

// Amounts are yen in every build: the premium table exists only in yen.
const pay = (kind: "monthly" | "bonus", defaultValue: string) =>
  ({
    id: "pay",
    labelKey: `social-insurance.field.${kind}`,
    unitKey: "unit.yen",
    sign: "nonnegative",
    defaultValue,
    input: "decimal",
  }) as const;
const business = {
  id: "business",
  labelKey: "social-insurance.field.business",
  defaultValue: "general",
  input: "choice",
  choices: businesses.map((id) => ({
    id,
    labelKey: `japan-payroll.business.${id}`,
  })),
} as const;
const kyokaiFields = [
  {
    id: "prefecture",
    labelKey: "social-insurance.field.prefecture",
    defaultValue: "tokyo",
    input: "choice",
    choices: prefectures.map((id) => ({
      id,
      labelKey: `japan-payroll.prefecture.${id}`,
    })),
  },
  {
    id: "age",
    labelKey: "social-insurance.field.age",
    defaultValue: "under-40",
    input: "choice",
    choices: ages.map((id) => ({ id, labelKey: `japan-payroll.age.${id}` })),
  },
  business,
] as const;
const share = (id: "healthRate" | "careRate", defaultValue: string) =>
  ({
    id,
    labelKey: `social-insurance.field.${id}`,
    unitKey: "unit.percent",
    sign: "nonnegative",
    defaultValue,
    input: "decimal",
  }) as const;

const premium = {
  base: "decimal",
  rate: "decimal",
  amount: "decimal",
} as const;
const working = (kind: "monthly" | "bonus") =>
  [
    {
      messageKey: `social-insurance.working.base-${kind}`,
      arguments: { pay: "decimal", health: "decimal", pension: "decimal" },
    },
    { messageKey: "social-insurance.working.health", arguments: premium },
    {
      messageKey: "social-insurance.working.health-care",
      arguments: { ...premium, care: "decimal" },
    },
    { messageKey: "social-insurance.working.support", arguments: premium },
    { messageKey: "social-insurance.working.pension", arguments: premium },
    { messageKey: "social-insurance.working.employment", arguments: premium },
    {
      messageKey: "social-insurance.working.total",
      arguments: { total: "decimal", pay: "decimal", rest: "decimal" },
    },
  ] as const;

const descriptor = (
  id: Input["operation"],
  kind: "monthly" | "bonus",
  fields: readonly FieldDescriptor[],
): OperationDescriptor => ({
  id,
  labelKey: `social-insurance.operation.${id}`,
  fields,
  working: working(kind),
});

export const operationDescriptors: Record<
  Input["operation"],
  OperationDescriptor
> = {
  "kyokai-monthly": descriptor("kyokai-monthly", "monthly", [
    pay("monthly", "300000"),
    ...kyokaiFields,
  ]),
  "kyokai-bonus": descriptor("kyokai-bonus", "bonus", [
    pay("bonus", "500000"),
    ...kyokaiFields,
  ]),
  "union-monthly": descriptor("union-monthly", "monthly", [
    pay("monthly", "300000"),
    share("healthRate", "4.925"),
    share("careRate", "0"),
    business,
  ]),
};
export const operations = Object.values(operationDescriptors);
export const errorCodes = ["invalid-field"] as const;
export type ErrorCode = (typeof errorCodes)[number];
export type Result = {
  calculatorId: "social-insurance";
  operation: Input["operation"];
  /** The employee's share of every premium, in yen. */
  answer: { kind: "decimal"; value: string };
  working: readonly WorkingStep[];
  visual: {
    kind: "premium-bars";
    health: string;
    care: string;
    support: string;
    pension: string;
    employment: string;
    total: string;
    pay: string;
    /** Pay left after the premiums, before any tax. */
    rest: string;
    healthBase: string;
    pensionBase: string;
    descriptionKey: string;
    alternativeKey: string;
  };
};

const failure = (field?: string): CalculationResult<Result, ErrorCode> => ({
  ok: false,
  error: { code: "invalid-field", ...(field ? { field } : {}) },
});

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
function percentText(value: bigint): string {
  const fraction = (value % percentUnit)
    .toString()
    .padStart(5, "0")
    .replace(/0+$/, "");
  return `${value / percentUnit}${fraction ? `.${fraction}` : ""}`;
}

export function calculate(input: Input): CalculationResult<Result, ErrorCode> {
  if (!Object.hasOwn(operationDescriptors, input.operation)) return failure();
  const amount = parseCurrencyMinorUnits(input.pay, "JPY", { positive: true });
  if (!amount.ok) return failure("pay");

  let healthShare: HealthShare;
  if (input.operation === "union-monthly") {
    const health = parseShare(input.healthRate ?? "");
    if (health === null) return failure("healthRate");
    const care = parseShare(input.careRate ?? "");
    if (care === null) return failure("careRate");
    healthShare = { health, care };
  } else {
    const prefecture = prefectures.find((id) => id === input.prefecture);
    if (!prefecture) return failure("prefecture");
    const age = ages.find((id) => id === input.age);
    if (!age) return failure("age");
    healthShare = kyokaiShare(prefecture, age === "from-40-to-64");
  }
  const businessId = businesses.find((id) => id === input.business);
  if (!businessId) return failure("business");

  const bonus = input.operation === "kyokai-bonus";
  const base = bonus ? standardBonus(amount.cents) : standardPay(amount.cents);
  const parts = insurance(amount.cents, base, healthShare, businessId);
  const rest = amount.cents - parts.total;

  const yen = (value: bigint) =>
    ({ kind: "decimal", value: value.toString() }) as const;
  const step = (
    id: string,
    args: Readonly<Record<string, WorkingArgument>>,
  ): WorkingStep => ({
    id,
    messageKey: `social-insurance.working.${id}`,
    args,
  });
  const line = (from: bigint, rate: bigint, result: bigint) => ({
    base: yen(from),
    rate: { kind: "decimal", value: percentText(rate) } as const,
    amount: yen(result),
  });
  const health = line(
    base.health,
    healthShare.health + healthShare.care,
    parts.health + parts.care,
  );

  return {
    ok: true,
    result: {
      calculatorId: "social-insurance",
      operation: input.operation,
      answer: yen(parts.total),
      working: [
        step(bonus ? "base-bonus" : "base-monthly", {
          pay: yen(amount.cents),
          health: yen(base.health),
          pension: yen(base.pension),
        }),
        healthShare.care > 0n
          ? step("health-care", { ...health, care: yen(parts.care) })
          : step("health", health),
        step("support", line(base.health, supportShare, parts.support)),
        step("pension", line(base.pension, pensionShare, parts.pension)),
        step(
          "employment",
          line(amount.cents, employmentShare(businessId), parts.employment),
        ),
        step("total", {
          total: yen(parts.total),
          pay: yen(amount.cents),
          rest: yen(rest),
        }),
      ],
      visual: {
        kind: "premium-bars",
        health: parts.health.toString(),
        care: parts.care.toString(),
        support: parts.support.toString(),
        pension: parts.pension.toString(),
        employment: parts.employment.toString(),
        total: parts.total.toString(),
        pay: amount.cents.toString(),
        rest: rest.toString(),
        healthBase: base.health.toString(),
        pensionBase: base.pension.toString(),
        descriptionKey: "social-insurance.visual.description",
        alternativeKey: "social-insurance.visual.alternative",
      },
    },
  };
}
