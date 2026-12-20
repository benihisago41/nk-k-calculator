import { expect, test } from "bun:test";
import { calculate, type Input } from "./index";

const base: Input = {
  operation: "income-tax-year",
  pay: "5000000",
  insurance: "700000",
  spouse: "without",
  under16: "0",
  from16: "0",
  from19: "0",
  from23: "0",
  other: "0",
};
const run = (input: Partial<Input> = {}) => {
  const output = calculate({ ...base, ...input });
  if (!output.ok) throw new Error(`${output.error.code} ${output.error.field}`);
  return output.result;
};

test("follows the official order of rounding", () => {
  // 3,560,000 − 1,740,000 = 1,820,000; 5% = 91,000; × 1.021 = 92,911.
  expect(run().answer.value).toBe("92900");
  // Two deductions of 380,000: 1,060,000 → 53,000 → 54,113.
  expect(run({ spouse: "with", from16: "1" }).answer.value).toBe("54100");
  // The agency's 2026 example, with its other deductions added up.
  const official = run({
    pay: "8970000",
    insurance: "1386102",
    spouse: "with",
    from16: "1",
    from19: "1",
    other: "1430000",
  });
  expect(official.visual.taxable).toBe("2146000");
  expect(official.working.find((s) => s.id === "base")?.args.base).toEqual({
    kind: "decimal",
    value: "117100",
  });
});

test("the split adds up to pay and shows the rate only when there is tax", () => {
  for (const pay of ["1", "740999", "1780000", "5000000", "30000000"]) {
    const v = run({ pay, under16: "2" }).visual;
    expect(Number(v.outside) + Number(v.deducted) + Number(v.taxable)).toBe(
      Number(pay),
    );
    for (const part of [v.outside, v.deducted, v.taxable])
      expect(Number(part)).toBeGreaterThanOrEqual(0);
  }
  expect(run({ pay: "1780000", insurance: "0" }).visual.rate).toBe("0");
  expect(run().visual.rate).toBe("5");
});

test("the adjustment step appears only when it applies", () => {
  const ids = (input: Partial<Input>) =>
    run(input).working.map((step) => step.id);
  expect(ids({})).toEqual(["earned", "deductions", "taxable", "base", "total"]);
  expect(ids({ pay: "10000000", from19: "1" })[1]).toBe("adjustment");
});

test("rejects unusable input by field", () => {
  const cases: [Partial<Input>, string][] = [
    [{ pay: "" }, "pay"],
    [{ pay: "0" }, "pay"],
    [{ pay: "1.5" }, "pay"],
    [{ insurance: "-1" }, "insurance"],
    [{ insurance: "" }, "insurance"],
    [{ spouse: "maybe" }, "spouse"],
    [{ under16: "" }, "under16"],
    [{ from16: "1.5" }, "from16"],
    [{ from19: "21" }, "from19"],
    [{ from23: "-1" }, "from23"],
    [{ other: "x" }, "other"],
  ];
  for (const [change, field] of cases)
    expect(calculate({ ...base, ...change })).toEqual({
      ok: false,
      error: { code: "invalid-field", field },
    });
  expect(
    calculate({ ...base, operation: "other" } as unknown as Input).ok,
  ).toBe(false);
});
