import type {
  CalculationResult,
  OperationDescriptor,
  WorkingStep,
} from "../contracts";
import {
  MAX_USD_CENTS,
  parseUsdCents,
  usdCentsToString,
} from "../numeric/money";
import { regional } from "../numeric/region";

/**
 * Japanese consumption tax, national and local shares combined, in percent.
 * 10: standard. 8: reduced rate for food and drink (until 31 March 2027) and
 * subscribed newspapers. 1: food and drink from 1 April 2027 to 31 March 2029
 * (Act No. 102 of 2026). National Tax Agency, checked 20 December 2026.
 */
const percentages = { "rate-10": "10", "rate-8": "8", "rate-1": "1" } as const;
export type Rate = keyof typeof percentages;
export const rates = Object.keys(percentages) as Rate[];
/** Businesses may choose how to settle a fraction of one yen (NTA No. 6371). */
export const roundings = ["floor", "half-up", "ceil"] as const;
export type Rounding = (typeof roundings)[number];

export type Input = {
  operation: "add-tax" | "remove-tax";
  price: string;
  rate: string;
  rounding: string;
};

const fields = (id: Input["operation"], defaultPrice: string) =>
  [
    {
      id: "price",
      labelKey: `consumption-tax.field.price.${id}`,
      unitKey: "unit.usd",
      sign: "nonnegative",
      defaultValue: defaultPrice,
      input: "decimal",
    },
    {
      id: "rate",
      labelKey: "consumption-tax.field.rate",
      defaultValue: "rate-10",
      input: "choice",
      choices: rates.map((rate) => ({
        id: rate,
        labelKey: `consumption-tax.${rate}`,
      })),
    },
    {
      id: "rounding",
      labelKey: "consumption-tax.field.rounding",
      defaultValue: "floor",
      input: "choice",
      choices: roundings.map((rounding) => ({
        id: rounding,
        labelKey: `consumption-tax.rounding.${rounding}`,
      })),
    },
  ] as const;
const workingArguments = {
  net: "decimal",
  tax: "decimal",
  gross: "decimal",
  rate: "decimal",
  divisor: "decimal",
  rounding: "message",
} as const;

export const operationDescriptors = {
  "add-tax": {
    id: "add-tax",
    labelKey: "consumption-tax.operation.add-tax",
    fields: fields("add-tax", regional("100", "1000")),
    working: [
      {
        messageKey: "consumption-tax.working.add-tax",
        arguments: workingArguments,
      },
    ],
  },
  "remove-tax": {
    id: "remove-tax",
    labelKey: "consumption-tax.operation.remove-tax",
    fields: fields("remove-tax", regional("110", "1100")),
    working: [
      {
        messageKey: "consumption-tax.working.remove-tax",
        arguments: workingArguments,
      },
    ],
  },
} satisfies Record<Input["operation"], OperationDescriptor>;
export const operations = Object.values(operationDescriptors);
export const errorCodes = ["invalid-field", "output-overflow"] as const;
export type ErrorCode = (typeof errorCodes)[number];
export type Result = {
  calculatorId: "consumption-tax";
  operation: Input["operation"];
  /** Tax-included price when adding tax, tax-excluded price when removing it. */
  answer: { kind: "decimal"; value: string };
  working: readonly WorkingStep[];
  visual: {
    kind: "tax-split";
    net: string;
    tax: string;
    gross: string;
    /** Percent, such as "10". */
    rate: string;
    descriptionKey: string;
    alternativeKey: string;
  };
};

function failure(
  code: ErrorCode,
  field?: string,
): CalculationResult<Result, ErrorCode> {
  return { ok: false, error: { code, ...(field ? { field } : {}) } };
}

/** Settle a nonnegative fraction to whole minor units. */
function settle(numerator: bigint, denominator: bigint, rounding: Rounding) {
  const whole = numerator / denominator;
  const rest = numerator % denominator;
  if (rest === 0n || rounding === "floor") return whole;
  if (rounding === "ceil") return whole + 1n;
  return rest * 2n >= denominator ? whole + 1n : whole;
}

export function calculate(input: Input): CalculationResult<Result, ErrorCode> {
  if (!Object.hasOwn(operationDescriptors, input.operation))
    return failure("invalid-field");
  const price = parseUsdCents(input.price);
  if (!price.ok) return failure("invalid-field", "price");
  const rateId = rates.find((id) => id === input.rate);
  if (!rateId) return failure("invalid-field", "rate");
  const rate = percentages[rateId];
  const rounding = roundings.find((id) => id === input.rounding);
  if (!rounding) return failure("invalid-field", "rounding");

  const adding = input.operation === "add-tax";
  // Tax on top of a net price is rate/100 of it; tax inside a gross price is
  // rate/(100 + rate) of it. Only the tax is settled, so net + tax = gross.
  const divisor = adding ? 100n : 100n + BigInt(rate);
  const tax = settle(price.cents * BigInt(rate), divisor, rounding);
  const net = adding ? price.cents : price.cents - tax;
  const gross = adding ? price.cents + tax : price.cents;
  if (gross > MAX_USD_CENTS) return failure("output-overflow");

  const money = {
    net: usdCentsToString(net),
    tax: usdCentsToString(tax),
    gross: usdCentsToString(gross),
  };
  return {
    ok: true,
    result: {
      calculatorId: "consumption-tax",
      operation: input.operation,
      answer: { kind: "decimal", value: adding ? money.gross : money.net },
      working: [
        {
          id: "summary",
          messageKey: `consumption-tax.working.${input.operation}`,
          args: {
            net: { kind: "decimal", value: money.net },
            tax: { kind: "decimal", value: money.tax },
            gross: { kind: "decimal", value: money.gross },
            rate: { kind: "decimal", value: rate },
            divisor: { kind: "decimal", value: divisor.toString() },
            rounding: {
              kind: "message",
              key: `consumption-tax.rounding.${rounding}`,
            },
          },
        },
      ],
      visual: {
        kind: "tax-split",
        ...money,
        rate,
        descriptionKey: "consumption-tax.visual.description",
        alternativeKey: "consumption-tax.visual.alternative",
      },
    },
  };
}
