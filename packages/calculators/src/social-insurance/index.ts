import type {
  CalculationResult,
  FieldDescriptor,
  OperationDescriptor,
  WorkingArgument,
  WorkingStep,
} from "../contracts";
import {
  businessField,
  kyokaiFields,
  parseBusiness,
  parseHealthShare,
  parseYen,
  percentText,
  unionFields,
  yen,
  yenField,
} from "../japan-payroll/fields";
import {
  employmentShare,
  insurance,
  pensionShare,
  standardBonus,
  standardPay,
  supportShare,
} from "../japan-payroll/insurance";

export type Input = {
  operation: "kyokai-monthly" | "kyokai-bonus" | "union-monthly";
  pay: string;
  business: string;
  prefecture?: string;
  age?: string;
  healthRate?: string;
  careRate?: string;
};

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
    yenField("pay", "social-insurance.field.monthly", "300000"),
    ...kyokaiFields,
    businessField,
  ]),
  "kyokai-bonus": descriptor("kyokai-bonus", "bonus", [
    yenField("pay", "social-insurance.field.bonus", "500000"),
    ...kyokaiFields,
    businessField,
  ]),
  "union-monthly": descriptor("union-monthly", "monthly", [
    yenField("pay", "social-insurance.field.monthly", "300000"),
    ...unionFields,
    businessField,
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

export function calculate(input: Input): CalculationResult<Result, ErrorCode> {
  if (!Object.hasOwn(operationDescriptors, input.operation)) return failure();
  const amount = parseYen(input, "pay", { positive: true });
  if (!amount.ok) return failure(amount.field);
  const pay = amount.value;
  const rates = parseHealthShare(
    input,
    input.operation === "union-monthly" ? "union" : "kyokai",
  );
  if (!rates.ok) return failure(rates.field);
  const healthShare = rates.value;
  const business = parseBusiness(input);
  if (!business.ok) return failure(business.field);

  const bonus = input.operation === "kyokai-bonus";
  const base = bonus ? standardBonus(pay) : standardPay(pay);
  const parts = insurance(pay, base, healthShare, business.value);
  const rest = pay - parts.total;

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
          pay: yen(pay),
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
          line(pay, employmentShare(business.value), parts.employment),
        ),
        step("total", {
          total: yen(parts.total),
          pay: yen(pay),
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
        pay: pay.toString(),
        rest: rest.toString(),
        healthBase: base.health.toString(),
        pensionBase: base.pension.toString(),
        descriptionKey: "social-insurance.visual.description",
        alternativeKey: "social-insurance.visual.alternative",
      },
    },
  };
}
