import type {
  CalculationResult,
  OperationDescriptor,
  WorkingStep,
} from "../contracts";
import { yen } from "../japan-payroll/fields";
import { incomeTax } from "../japan-payroll/tax";
import {
  earnedSteps,
  earnedWorking,
  parseTaxInput,
  type TaxFields,
  taxableSteps,
  taxableWorking,
  taxFields,
} from "../japan-payroll/tax-topic";

export type Input = { operation: "income-tax-year" } & TaxFields;

export const operationDescriptors = {
  "income-tax-year": {
    id: "income-tax-year",
    labelKey: "japan-income-tax.operation.income-tax-year",
    fields: taxFields,
    working: [
      ...earnedWorking,
      ...taxableWorking,
      {
        messageKey: "japan-income-tax.working.base",
        arguments: {
          taxable: "decimal",
          rate: "decimal",
          less: "decimal",
          base: "decimal",
        },
      },
      {
        messageKey: "japan-income-tax.working.total",
        arguments: { base: "decimal", tax: "decimal" },
      },
    ],
  },
} satisfies Record<Input["operation"], OperationDescriptor>;
export const operations = Object.values(operationDescriptors);
export const errorCodes = ["invalid-field"] as const;
export type ErrorCode = (typeof errorCodes)[number];
export type Result = {
  calculatorId: "japan-income-tax";
  operation: Input["operation"];
  /** Income tax with the surtaxes for the year, in yen. */
  answer: { kind: "decimal"; value: string };
  working: readonly WorkingStep[];
  visual: {
    kind: "income-split";
    pay: string;
    /** Pay that is not income: the employment deduction and the adjustment. */
    outside: string;
    /** Deductions from income that were actually used. */
    deducted: string;
    taxable: string;
    net: string;
    /** Marginal rate in percent, before the surtaxes. */
    rate: string;
    tax: string;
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
  const parsed = parseTaxInput(input);
  if (!parsed.ok) return failure(parsed.field);
  const { pay } = parsed.value;
  const tax = incomeTax(parsed.value);
  const { net } = tax.income;
  return {
    ok: true,
    result: {
      calculatorId: "japan-income-tax",
      operation: input.operation,
      answer: yen(tax.total),
      working: [
        ...earnedSteps(parsed.value, tax),
        ...taxableSteps(parsed.value, tax),
        {
          id: "base",
          messageKey: "japan-income-tax.working.base",
          args: {
            taxable: yen(tax.taxable),
            rate: yen(tax.bracket.percent),
            less: yen(tax.bracket.less),
            base: yen(tax.base),
          },
        },
        {
          id: "total",
          messageKey: "japan-income-tax.working.total",
          args: { base: yen(tax.base), tax: yen(tax.total) },
        },
      ],
      visual: {
        kind: "income-split",
        pay: pay.toString(),
        outside: (pay - net).toString(),
        deducted: (net - tax.taxable).toString(),
        taxable: tax.taxable.toString(),
        net: net.toString(),
        rate: (tax.taxable > 0n ? tax.bracket.percent : 0n).toString(),
        tax: tax.total.toString(),
        descriptionKey: "japan-income-tax.visual.description",
        alternativeKey: "japan-income-tax.visual.alternative",
      },
    },
  };
}
