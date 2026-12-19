import type {
  CalculationResult,
  FieldDescriptor,
  OperationDescriptor,
  WorkingArgument,
  WorkingStep,
} from "../contracts";
import {
  businessField,
  householdFields,
  kyokaiFields,
  parseBusiness,
  parseCount,
  parseHealthShare,
  parseHousehold,
  parseYen,
  unionFields,
  yen,
  yenField,
} from "../japan-payroll/fields";
import {
  insurance,
  standardBonus,
  standardPay,
} from "../japan-payroll/insurance";
import { incomeTax, residentTax } from "../japan-payroll/tax";

export type Input = {
  operation: "kyokai-year" | "union-year";
  monthly: string;
  bonus: string;
  /** Bonuses a year, 0 to 3; from the fourth they count as monthly pay. */
  times: string;
  business: string;
  spouse: string;
  under16: string;
  from16: string;
  from19: string;
  from23: string;
  prefecture?: string;
  age?: string;
  healthRate?: string;
  careRate?: string;
};

const payFields = [
  yenField("monthly", "take-home-pay.field.monthly", "300000"),
  yenField("bonus", "take-home-pay.field.bonus", "500000"),
  {
    id: "times",
    labelKey: "take-home-pay.field.times",
    unitKey: "take-home-pay.unit.times",
    defaultValue: "2",
    input: "integer",
  },
] as const satisfies readonly FieldDescriptor[];

const descriptor = (
  id: Input["operation"],
  insurer: readonly FieldDescriptor[],
): OperationDescriptor => ({
  id,
  labelKey: `take-home-pay.operation.${id}`,
  fields: [...payFields, ...insurer, businessField, ...householdFields],
  working: [
    {
      messageKey: "take-home-pay.working.gross",
      arguments: {
        monthly: "decimal",
        bonus: "decimal",
        times: "decimal",
        gross: "decimal",
      },
    },
    {
      messageKey: "take-home-pay.working.insurance",
      arguments: {
        perMonth: "decimal",
        onBonuses: "decimal",
        insurance: "decimal",
      },
    },
    {
      messageKey: "take-home-pay.working.income-tax",
      arguments: { net: "decimal", taxable: "decimal", tax: "decimal" },
    },
    {
      messageKey: "take-home-pay.working.resident-tax",
      arguments: { net: "decimal", taxable: "decimal", tax: "decimal" },
    },
    {
      messageKey: "take-home-pay.working.total",
      arguments: {
        gross: "decimal",
        insurance: "decimal",
        incomeTax: "decimal",
        residentTax: "decimal",
        takeHome: "decimal",
      },
    },
  ],
});

export const operationDescriptors: Record<
  Input["operation"],
  OperationDescriptor
> = {
  "kyokai-year": descriptor("kyokai-year", kyokaiFields),
  "union-year": descriptor("union-year", unionFields),
};
export const operations = Object.values(operationDescriptors);
export const errorCodes = ["invalid-field"] as const;
export type ErrorCode = (typeof errorCodes)[number];
export type Result = {
  calculatorId: "take-home-pay";
  operation: Input["operation"];
  /** Pay left for the year, in yen. Negative when premiums exceed tiny pay. */
  answer: { kind: "decimal"; value: string };
  working: readonly WorkingStep[];
  visual: {
    kind: "pay-split";
    gross: string;
    takeHome: string;
    /** A twelfth of the year's take-home pay, below one yen dropped. */
    perMonth: string;
    insurance: string;
    incomeTax: string;
    residentTax: string;
    descriptionKey: string;
    alternativeKey: string;
  };
};

const failure = (field?: string): CalculationResult<Result, ErrorCode> => ({
  ok: false,
  error: { code: "invalid-field", ...(field ? { field } : {}) },
});

const step = (
  id: string,
  args: Readonly<Record<string, WorkingArgument>>,
): WorkingStep => ({ id, messageKey: `take-home-pay.working.${id}`, args });

export function calculate(input: Input): CalculationResult<Result, ErrorCode> {
  if (!Object.hasOwn(operationDescriptors, input.operation)) return failure();
  const monthly = parseYen(input, "monthly", { positive: true });
  if (!monthly.ok) return failure(monthly.field);
  const bonus = parseYen(input, "bonus");
  if (!bonus.ok) return failure(bonus.field);
  const times = parseCount(input, "times", 3);
  if (!times.ok) return failure(times.field);
  const rates = parseHealthShare(
    input,
    input.operation === "union-year" ? "union" : "kyokai",
  );
  if (!rates.ok) return failure(rates.field);
  const business = parseBusiness(input);
  if (!business.ok) return failure(business.field);
  const household = parseHousehold(input);
  if (!household.ok) return failure(household.field);

  const gross = monthly.value * 12n + bonus.value * times.value;
  const perMonth = insurance(
    monthly.value,
    standardPay(monthly.value),
    rates.value,
    business.value,
  ).total;
  let onBonuses = 0n;
  let counted = 0n;
  for (let i = 0n; i < times.value; i++) {
    const base = standardBonus(bonus.value, counted);
    counted += base.health;
    onBonuses += insurance(
      bonus.value,
      base,
      rates.value,
      business.value,
    ).total;
  }
  const premiums = perMonth * 12n + onBonuses;

  // Resident tax follows last year's income, taken to be the same as this year's.
  const taxInput = {
    pay: gross,
    insurance: premiums,
    household: household.value,
    other: 0n,
  };
  const income = incomeTax(taxInput);
  const resident = residentTax(taxInput);
  const takeHome = gross - premiums - income.total - resident.total;
  const net = yen(income.income.net);

  return {
    ok: true,
    result: {
      calculatorId: "take-home-pay",
      operation: input.operation,
      answer: yen(takeHome),
      working: [
        step("gross", {
          monthly: yen(monthly.value),
          bonus: yen(bonus.value),
          times: yen(times.value),
          gross: yen(gross),
        }),
        step("insurance", {
          perMonth: yen(perMonth),
          onBonuses: yen(onBonuses),
          insurance: yen(premiums),
        }),
        step("income-tax", {
          net,
          taxable: yen(income.taxable),
          tax: yen(income.total),
        }),
        step("resident-tax", {
          net,
          taxable: yen(resident.taxable),
          tax: yen(resident.total),
        }),
        step("total", {
          gross: yen(gross),
          insurance: yen(premiums),
          incomeTax: yen(income.total),
          residentTax: yen(resident.total),
          takeHome: yen(takeHome),
        }),
      ],
      visual: {
        kind: "pay-split",
        gross: gross.toString(),
        takeHome: takeHome.toString(),
        perMonth: (takeHome / 12n).toString(),
        insurance: premiums.toString(),
        incomeTax: income.total.toString(),
        residentTax: resident.total.toString(),
        descriptionKey: "take-home-pay.visual.description",
        alternativeKey: "take-home-pay.visual.alternative",
      },
    },
  };
}
