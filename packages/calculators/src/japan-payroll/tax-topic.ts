/** Inputs and first working steps shared by the income and resident tax topics. */
import type {
  FieldDescriptor,
  WorkingStep,
  WorkingTemplateDescriptor,
} from "../contracts";
import {
  type Fields,
  householdFields,
  type Parsed,
  parseHousehold,
  parseYen,
  yen,
  yenField,
} from "./fields";
import type { incomeTax, residentTax, TaxInput } from "./tax";

export type TaxFields = {
  pay: string;
  insurance: string;
  spouse: string;
  under16: string;
  from16: string;
  from19: string;
  from23: string;
  other: string;
};

export const taxFields: readonly FieldDescriptor[] = [
  yenField("pay", "japan-payroll.field.yearly", "5000000"),
  yenField("insurance", "japan-payroll.field.insurance", "700000"),
  ...householdFields,
  yenField("other", "japan-payroll.field.other", "0"),
];

export function parseTaxInput(fields: Fields): Parsed<TaxInput> {
  const pay = parseYen(fields, "pay", { positive: true });
  if (!pay.ok) return pay;
  const insurance = parseYen(fields, "insurance");
  if (!insurance.ok) return insurance;
  const household = parseHousehold(fields);
  if (!household.ok) return household;
  const other = parseYen(fields, "other");
  if (!other.ok) return other;
  return {
    ok: true,
    value: {
      pay: pay.value,
      insurance: insurance.value,
      household: household.value,
      other: other.value,
    },
  };
}

export const earnedWorking = [
  {
    messageKey: "japan-payroll.working.earned",
    arguments: { pay: "decimal", deduction: "decimal", earned: "decimal" },
  },
  {
    messageKey: "japan-payroll.working.adjustment",
    arguments: { earned: "decimal", adjustment: "decimal", net: "decimal" },
  },
] as const satisfies readonly WorkingTemplateDescriptor[];
export const taxableWorking = [
  {
    messageKey: "japan-payroll.working.deductions",
    arguments: {
      insurance: "decimal",
      basic: "decimal",
      spouse: "decimal",
      dependents: "decimal",
      other: "decimal",
      total: "decimal",
    },
  },
  {
    messageKey: "japan-payroll.working.taxable",
    arguments: { net: "decimal", total: "decimal", taxable: "decimal" },
  },
] as const satisfies readonly WorkingTemplateDescriptor[];

type Tax = ReturnType<typeof incomeTax> | ReturnType<typeof residentTax>;

export function earnedSteps(input: TaxInput, tax: Tax): WorkingStep[] {
  const { earned, adjustment, net } = tax.income;
  const steps: WorkingStep[] = [
    {
      id: "earned",
      messageKey: "japan-payroll.working.earned",
      args: {
        pay: yen(input.pay),
        deduction: yen(input.pay - earned),
        earned: yen(earned),
      },
    },
  ];
  if (adjustment > 0n)
    steps.push({
      id: "adjustment",
      messageKey: "japan-payroll.working.adjustment",
      args: {
        earned: yen(earned),
        adjustment: yen(adjustment),
        net: yen(net),
      },
    });
  return steps;
}

export function taxableSteps(input: TaxInput, tax: Tax): WorkingStep[] {
  const { basic, spouse, dependents, total } = tax.deductions;
  return [
    {
      id: "deductions",
      messageKey: "japan-payroll.working.deductions",
      args: {
        insurance: yen(input.insurance),
        basic: yen(basic),
        spouse: yen(spouse),
        dependents: yen(dependents),
        other: yen(input.other),
        total: yen(total),
      },
    },
    {
      id: "taxable",
      messageKey: "japan-payroll.working.taxable",
      args: {
        net: yen(tax.income.net),
        total: yen(total),
        taxable: yen(tax.taxable),
      },
    },
  ];
}
