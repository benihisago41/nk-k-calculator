import type {
  CalculationResult,
  OperationDescriptor,
  WorkingArgument,
  WorkingStep,
} from "../contracts";
import { yen } from "../japan-payroll/fields";
import { residentTax } from "../japan-payroll/tax";
import {
  earnedSteps,
  earnedWorking,
  parseTaxInput,
  type TaxFields,
  taxableSteps,
  taxableWorking,
  taxFields,
} from "../japan-payroll/tax-topic";

export type Input = { operation: "resident-tax-year" } & TaxFields;

const line = { net: "decimal", line: "decimal" } as const;
export const operationDescriptors = {
  "resident-tax-year": {
    id: "resident-tax-year",
    labelKey: "resident-tax.operation.resident-tax-year",
    fields: taxFields,
    working: [
      ...earnedWorking,
      { messageKey: "resident-tax.working.exempt", arguments: line },
      { messageKey: "resident-tax.working.flat", arguments: line },
      ...taxableWorking,
      {
        messageKey: "resident-tax.working.levy",
        arguments: { taxable: "decimal", levy: "decimal" },
      },
      {
        messageKey: "resident-tax.working.credit",
        arguments: { levy: "decimal", credit: "decimal", rest: "decimal" },
      },
      {
        messageKey: "resident-tax.working.relief",
        arguments: { line: "decimal", relief: "decimal" },
      },
      {
        messageKey: "resident-tax.working.split",
        arguments: { city: "decimal", prefecture: "decimal" },
      },
      {
        messageKey: "resident-tax.working.total",
        arguments: {
          income: "decimal",
          perCapita: "decimal",
          forest: "decimal",
          tax: "decimal",
        },
      },
    ],
  },
} satisfies Record<Input["operation"], OperationDescriptor>;
export const operations = Object.values(operationDescriptors);
export const errorCodes = ["invalid-field"] as const;
export type ErrorCode = (typeof errorCodes)[number];
export type Result = {
  calculatorId: "resident-tax";
  operation: Input["operation"];
  /** Resident tax and forest environment tax for the year, in yen. */
  answer: { kind: "decimal"; value: string };
  working: readonly WorkingStep[];
  visual: {
    kind: "levy-bars";
    status: "exempt" | "flat" | "taxed";
    city: string;
    prefecture: string;
    perCapita: string;
    forest: string;
    total: string;
    pay: string;
    net: string;
    taxable: string;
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
): WorkingStep => ({ id, messageKey: `resident-tax.working.${id}`, args });

function incomeLevySteps(tax: ReturnType<typeof residentTax>): WorkingStep[] {
  const levy = tax.taxable / 10n;
  const credit = tax.cityCredit + tax.prefectureCredit;
  return [
    step("levy", { taxable: yen(tax.taxable), levy: yen(levy) }),
    step("credit", {
      levy: yen(levy),
      credit: yen(credit),
      rest: yen(levy - credit),
    }),
    ...(tax.relief > 0n
      ? [
          step("relief", {
            line: yen(tax.incomeLevyLine),
            relief: yen(tax.relief),
          }),
        ]
      : []),
    step("split", { city: yen(tax.city), prefecture: yen(tax.prefecture) }),
  ];
}

export function calculate(input: Input): CalculationResult<Result, ErrorCode> {
  if (!Object.hasOwn(operationDescriptors, input.operation)) return failure();
  const parsed = parseTaxInput(input);
  if (!parsed.ok) return failure(parsed.field);
  const tax = residentTax(parsed.value);
  const net = yen(tax.income.net);
  return {
    ok: true,
    result: {
      calculatorId: "resident-tax",
      operation: input.operation,
      answer: yen(tax.total),
      working: [
        ...earnedSteps(parsed.value, tax),
        ...(tax.status === "exempt"
          ? [step("exempt", { net, line: yen(tax.perCapitaLine) })]
          : tax.status === "flat"
            ? [step("flat", { net, line: yen(tax.incomeLevyLine) })]
            : [...taxableSteps(parsed.value, tax), ...incomeLevySteps(tax)]),
        step("total", {
          income: yen(tax.city + tax.prefecture),
          perCapita: yen(tax.perCapita),
          forest: yen(tax.forest),
          tax: yen(tax.total),
        }),
      ],
      visual: {
        kind: "levy-bars",
        status: tax.status,
        city: tax.city.toString(),
        prefecture: tax.prefecture.toString(),
        perCapita: tax.perCapita.toString(),
        forest: tax.forest.toString(),
        total: tax.total.toString(),
        pay: parsed.value.pay.toString(),
        net: tax.income.net.toString(),
        taxable: tax.taxable.toString(),
        descriptionKey: "resident-tax.visual.description",
        alternativeKey: "resident-tax.visual.alternative",
      },
    },
  };
}
