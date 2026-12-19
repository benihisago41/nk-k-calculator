import { expect, test } from "bun:test";
import { calculate, type Input } from "./index";

const base: Input = {
  operation: "resident-tax-year",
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
const ids = (input: Partial<Input>) =>
  run(input).working.map((step) => step.id);

test("adds the income levies, the per-capita levy and the forest tax", () => {
  // 2,430,000: 145,800 − 1,500 and 97,200 − 1,000; + 4,000 + 1,000.
  const { answer, visual } = run();
  expect(answer.value).toBe("245500");
  expect([visual.city, visual.prefecture]).toEqual(["144300", "96200"]);
  // 1,770,000: 106,200 − 4,500 and 70,800 − 3,000.
  expect(run({ spouse: "with", from16: "1" }).answer.value).toBe("174500");
  // Tama city's 204,300 yen plus the forest tax its page leaves out.
  const tama = run({
    pay: "5750000",
    insurance: "470000",
    spouse: "with",
    from16: "1",
    from19: "1",
    other: "35000",
  });
  expect(tama.answer.value).toBe("205300");
});

test("the working says why little or no tax is charged", () => {
  expect(run({ pay: "1190000", insurance: "0" }).answer.value).toBe("0");
  expect(ids({ pay: "1190000" })).toEqual(["earned", "exempt", "total"]);
  expect(run({ pay: "1800000", spouse: "with" }).answer.value).toBe("5000");
  expect(ids({ pay: "1800000", spouse: "with" })).toEqual([
    "earned",
    "flat",
    "total",
  ]);
  const eased = { pay: "1861000", insurance: "0", spouse: "with" };
  expect(run(eased).answer.value).toBe("6000");
  expect(ids(eased)).toContain("relief");
  expect(ids({})).not.toContain("relief");
});

test("the bars add up to the answer", () => {
  for (const pay of ["1", "1190001", "1861000", "5000000", "40000000"]) {
    const { visual: v, answer } = run({ pay, spouse: "with" });
    expect(
      [v.city, v.prefecture, v.perCapita, v.forest]
        .map(Number)
        .reduce((a, b) => a + b),
    ).toBe(Number(answer.value));
  }
});

test("rejects unusable input by field", () => {
  const cases: [Partial<Input>, string][] = [
    [{ pay: "0" }, "pay"],
    [{ insurance: "0.5" }, "insurance"],
    [{ spouse: "" }, "spouse"],
    [{ from23: "21" }, "from23"],
    [{ other: "" }, "other"],
  ];
  for (const [change, field] of cases)
    expect(calculate({ ...base, ...change })).toEqual({
      ok: false,
      error: { code: "invalid-field", field },
    });
});
