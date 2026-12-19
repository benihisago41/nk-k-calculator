import { expect, test } from "bun:test";
import { calculate, type Input } from "./index";

const answer = (input: Record<string, string>) => {
  const output = calculate(input as Input);
  if (!output.ok) throw new Error(output.error.code);
  return output.result.answer.value;
};

test("average end area multiplies the mean section by the distance", () => {
  // (12.5 + 15.5) ÷ 2 = 14 m²; × 20 m = 280 m³.
  expect(
    answer({
      operation: "average-end-area",
      area1: "12.5",
      area2: "15.5",
      distance: "20",
    }),
  ).toBe("280");
  // A section that tapers to nothing.
  expect(
    answer({
      operation: "average-end-area",
      area1: "8",
      area2: "0",
      distance: "5",
    }),
  ).toBe("20");
});

test("change factors always start from the bank volume", () => {
  expect(
    answer({ operation: "loose-volume", bank: "250", looseFactor: "1.25" }),
  ).toBe("312.5");
  expect(
    answer({
      operation: "compacted-volume",
      bank: "250",
      compactFactor: "0.9",
    }),
  ).toBe("225");
  // 100 m³ of fill at C = 0.8 takes 125 m³ from the bank.
  expect(
    answer({ operation: "bank-for-fill", fill: "100", compactFactor: "0.8" }),
  ).toBe("125");
});

test("rejects unusable values", () => {
  const input = { operation: "loose-volume", bank: "100", looseFactor: "1.2" };
  const run = (change: Record<string, string>) =>
    calculate({ ...input, ...change } as unknown as Input);
  expect(run({ bank: "-1" })).toEqual({
    ok: false,
    error: { code: "out-of-range", field: "bank" },
  });
  expect(run({ looseFactor: "0" })).toEqual({
    ok: false,
    error: { code: "factor-range", field: "looseFactor" },
  });
  expect(run({ looseFactor: "120" })).toEqual({
    ok: false,
    error: { code: "factor-range", field: "looseFactor" },
  });
  expect(run({ bank: "x" })).toEqual({
    ok: false,
    error: { code: "invalid-field", field: "bank" },
  });
  expect(run({ operation: "other" }).ok).toBe(false);
});
