import { expect, test } from "bun:test";
import { calculate as incomeTax } from "../japan-income-tax";
import { calculate as residentTax } from "../resident-tax";
import { calculate as socialInsurance } from "../social-insurance";
import { calculate, type Input } from "./index";

const base: Input = {
  operation: "kyokai-year",
  monthly: "300000",
  bonus: "500000",
  times: "2",
  prefecture: "tokyo",
  age: "under-40",
  business: "general",
  spouse: "without",
  under16: "0",
  from16: "0",
  from19: "0",
  from23: "0",
};
const run = (input: Partial<Input> = {}) => {
  const output = calculate({ ...base, ...input });
  if (!output.ok) throw new Error(`${output.error.code} ${output.error.field}`);
  return output.result;
};
const parts = (input: Partial<Input> = {}) => {
  const { gross, insurance, incomeTax, residentTax, takeHome } =
    run(input).visual;
  return [gross, insurance, incomeTax, residentTax, takeHome].map(Number);
};

test("a year of pay with two bonuses, worked by hand", () => {
  // 44,070 × 12 + 73,450 × 2; 1,524,000 × 5% × 1.021; 126,500 + 84,300 + 5,000.
  expect(parts()).toEqual([4_600_000, 675_740, 77_800, 215_800, 3_630_660]);
  expect(run().visual.perMonth).toBe("302555");
});

test("a health insurance society's rates, no bonus and a spouse", () => {
  // 45,195 × 12; 477,000 × 5% × 1.021; 65,200 + 43,400 + 5,000.
  expect(
    parts({
      operation: "union-year",
      healthRate: "4.5",
      careRate: "0.8",
      times: "0",
      spouse: "with",
    }),
  ).toEqual([3_600_000, 542_340, 24_300, 113_600, 2_919_760]);
});

test("bonuses share the yearly health insurance cap", () => {
  // Second bonus: 5,730,000 − 3,000,000 = 2,730,000 for health, 1,500,000 for
  // pension. 121,805 × 12 + 327,750 + 311,954.
  expect(
    parts({
      monthly: "1000000",
      bonus: "3000000",
      age: "from-40-to-64",
      under16: "1",
    }),
  ).toEqual([18_000_000, 2_101_364, 2_871_800, 1_339_200, 11_687_636]);
});

test("agrees with the three single calculators", () => {
  const value = (
    output:
      | ReturnType<typeof incomeTax>
      | ReturnType<typeof residentTax>
      | ReturnType<typeof socialInsurance>,
  ) => {
    if (!output.ok) throw new Error(output.error.field);
    return Number(output.result.answer.value);
  };
  for (const [monthly, bonus, age, spouse, from19] of [
    ["98000", "0", "under-40", "without", "0"],
    ["255940", "412345", "from-40-to-64", "with", "0"],
    ["410000", "900500", "from-65-to-69", "with", "1"],
    ["1234567", "2000000", "from-40-to-64", "without", "2"],
  ] as const) {
    const job = { prefecture: "osaka", age, business: "construction" };
    const family = { spouse, from19, under16: "1", from16: "0", from23: "1" };
    const month = value(
      socialInsurance({ operation: "kyokai-monthly", pay: monthly, ...job }),
    );
    const each =
      bonus === "0"
        ? 0
        : value(
            socialInsurance({ operation: "kyokai-bonus", pay: bonus, ...job }),
          );
    const insurance = month * 12 + each * 2;
    const gross = Number(monthly) * 12 + Number(bonus) * 2;
    const yearly = {
      pay: String(gross),
      insurance: String(insurance),
      other: "0",
      ...family,
    };
    const a = value(incomeTax({ operation: "income-tax-year", ...yearly }));
    const b = value(residentTax({ operation: "resident-tax-year", ...yearly }));
    expect(parts({ monthly, bonus, ...job, ...family })).toEqual([
      gross,
      insurance,
      a,
      b,
      gross - insurance - a - b,
    ]);
  }
});

test("what is left and what is withheld add up to pay", () => {
  for (let monthly = 1; monthly < 3_000_000; monthly += 77_777)
    for (const times of ["0", "1", "3"]) {
      const [gross, ...rest] = parts({ monthly: String(monthly), times });
      expect(rest.reduce((a, b) => a + b)).toBe(gross as number);
    }
});

test("rejects unusable input by field", () => {
  const cases: [Partial<Input>, string][] = [
    [{ monthly: "0" }, "monthly"],
    [{ bonus: "" }, "bonus"],
    [{ times: "4" }, "times"],
    [{ times: "1.5" }, "times"],
    [{ prefecture: "edo" }, "prefecture"],
    [{ age: "70" }, "age"],
    [{ operation: "union-year" }, "healthRate"],
    [{ business: "other" }, "business"],
    [{ spouse: "" }, "spouse"],
    [{ from16: "21" }, "from16"],
  ];
  for (const [change, field] of cases)
    expect(calculate({ ...base, ...change })).toEqual({
      ok: false,
      error: { code: "invalid-field", field },
    });
});
