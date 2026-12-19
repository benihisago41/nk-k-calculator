import { expect, test } from "bun:test";
import { calculate, type Input } from "./index";

const monthly: Input = {
  operation: "kyokai-monthly",
  pay: "300000",
  prefecture: "tokyo",
  age: "under-40",
  business: "general",
};
const run = (input: Partial<Input>) => {
  const output = calculate({ ...monthly, ...input });
  if (!output.ok) throw new Error(`${output.error.code} ${output.error.field}`);
  return output.result;
};
const parts = (input: Partial<Input>) => {
  const { health, care, support, pension, employment, total } =
    run(input).visual;
  return [health, care, support, pension, employment, total].map(Number);
};

// Health, care, support and pension come from the printed Tokyo table;
// employment insurance is 300,000 × 5/1,000.
test("monthly pay in Tokyo follows the printed premium table", () => {
  expect(parts({})).toEqual([14775, 0, 345, 27450, 1500, 44070]);
  expect(parts({ age: "from-40-to-64" })).toEqual([
    14775,
    17205 - 14775,
    345,
    27450,
    1500,
    46500,
  ]);
  expect(parts({ age: "from-65-to-69" })).toEqual(parts({}));
});

test("health and care are rounded together, not one by one", () => {
  // 410,000 × 4.925% = 20,192.5 and × 5.735% = 23,513.5; both drop 50 sen.
  expect(parts({ pay: "410000", age: "from-40-to-64" })).toEqual([
    20192,
    23513 - 20192,
    471,
    37515,
    2050,
    23513 + 471 + 37515 + 2050,
  ]);
});

test("a bonus uses the standard bonus, employment insurance the full amount", () => {
  // 500,000 × 4.925%, 0.115% and 9.15%; 500,500 × 0.5% = 2,502.5.
  expect(parts({ operation: "kyokai-bonus", pay: "500500" })).toEqual([
    24625, 0, 575, 45750, 2502, 73452,
  ]);
  const capped = run({ operation: "kyokai-bonus", pay: "6000000" }).visual;
  expect(capped.healthBase).toBe("5730000");
  expect(capped.pensionBase).toBe("1500000");
  expect(capped.employment).toBe("30000");
});

test("a health insurance society uses the rates entered", () => {
  const union = {
    operation: "union-monthly",
    healthRate: "4.5",
    careRate: "0.8",
  } as const;
  expect(parts(union)).toEqual([13500, 2400, 345, 27450, 1500, 45195]);
  // The same rates as Kyokai Kenpo give the same answer.
  expect(parts({ ...union, healthRate: "4.925", careRate: "0.81" })).toEqual(
    parts({ age: "from-40-to-64" }),
  );
  expect(parts({ ...union, healthRate: "0", careRate: "0" })[0]).toBe(0);
});

test("the business type changes only employment insurance", () => {
  expect(parts({ business: "construction" })[4]).toBe(1800);
  expect(parts({ business: "agriculture" })[4]).toBe(1800);
});

test("the working shows the rates and bases that produced the answer", () => {
  const working = run({
    age: "from-40-to-64",
    business: "construction",
  }).working;
  expect(working.map((step) => step.id)).toEqual([
    "base-monthly",
    "health-care",
    "support",
    "pension",
    "employment",
    "total",
  ]);
  const rates = working.slice(1, 5).map((step) => step.args.rate);
  expect(rates).toEqual(
    ["5.735", "0.115", "9.15", "0.6"].map((value) => ({
      kind: "decimal",
      value,
    })),
  );
});

test("rejects unusable input by field", () => {
  const union = {
    operation: "union-monthly",
    healthRate: "5",
    careRate: "0",
  } as const;
  const cases: [Partial<Input>, string][] = [
    [{ pay: "" }, "pay"],
    [{ pay: "0" }, "pay"],
    [{ pay: "-1" }, "pay"],
    [{ pay: "300000.5" }, "pay"],
    [{ pay: "1e5" }, "pay"],
    [{ prefecture: "edo" }, "prefecture"],
    [{ age: "70" }, "age"],
    [{ business: "other" }, "business"],
    [{ ...union, healthRate: "" }, "healthRate"],
    [{ ...union, healthRate: "20.1" }, "healthRate"],
    [{ ...union, healthRate: "4.1234567" }, "healthRate"],
    [{ ...union, careRate: "-1" }, "careRate"],
  ];
  for (const [change, field] of cases)
    expect(calculate({ ...monthly, ...change })).toEqual({
      ok: false,
      error: { code: "invalid-field", field },
    });
  expect(
    calculate({ ...monthly, operation: "other" } as unknown as Input).ok,
  ).toBe(false);
});
