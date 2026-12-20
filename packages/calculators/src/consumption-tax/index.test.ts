import { expect, test } from "bun:test";
import { calculate, type Input } from "./index";

const run = (
  operation: string,
  price: string,
  rate: string,
  rounding = "floor",
) => {
  const output = calculate({
    operation,
    price,
    rate: `rate-${rate}`,
    rounding,
  } as Input);
  if (!output.ok) throw new Error(output.error.code);
  const { net, tax, gross } = output.result.visual;
  return { answer: output.result.answer.value, net, tax, gross };
};

// Worked by hand: 1,000 × 10% = 100; 1,080 × 8/108 = 80; 1,010 × 1/101 = 10.
test.each([
  ["add-tax", "1000", "10", "1100", "100"],
  ["add-tax", "1000", "8", "1080", "80"],
  ["add-tax", "1000", "1", "1010", "10"],
  ["remove-tax", "1100", "10", "1000", "100"],
  ["remove-tax", "1080", "8", "1000", "80"],
  ["remove-tax", "1010", "1", "1000", "10"],
])("%s %s at %s%% gives %s", (operation, price, rate, answer, tax) => {
  const result = run(operation, price, rate);
  expect(result.answer).toBe(answer);
  expect(result.tax).toBe(tax);
});

// This build settles in cents: 1.23 × 10% = 0.123 and 1.00 × 10/110 = 0.0909…
test("only the tax is rounded, so the parts always add up", () => {
  expect(run("add-tax", "1.23", "10", "floor").tax).toBe("0.12");
  expect(run("add-tax", "1.23", "10", "half-up").tax).toBe("0.12");
  expect(run("add-tax", "1.23", "10", "ceil").tax).toBe("0.13");
  expect(run("add-tax", "1.25", "10", "half-up").tax).toBe("0.13");
  expect(run("remove-tax", "1", "10", "floor")).toEqual({
    answer: "0.91",
    net: "0.91",
    tax: "0.09",
    gross: "1",
  });
  expect(run("remove-tax", "1", "10", "ceil").net).toBe("0.9");
});

test("a zero price has no tax", () => {
  expect(run("add-tax", "0", "10", "ceil").gross).toBe("0");
});

test("rejects unusable input and unsupported choices", () => {
  const valid: Input = {
    operation: "add-tax",
    price: "100",
    rate: "rate-10",
    rounding: "floor",
  };
  for (const price of ["", "-1", "1.001", "1e3", "1,000"])
    expect(calculate({ ...valid, price })).toEqual({
      ok: false,
      error: { code: "invalid-field", field: "price" },
    });
  expect(calculate({ ...valid, rate: "rate-5" })).toEqual({
    ok: false,
    error: { code: "invalid-field", field: "rate" },
  });
  expect(calculate({ ...valid, rounding: "even" })).toEqual({
    ok: false,
    error: { code: "invalid-field", field: "rounding" },
  });
  expect(calculate({ ...valid, price: "9999999999999999" })).toEqual({
    ok: false,
    error: { code: "output-overflow" },
  });
  expect(
    calculate({ ...valid, operation: "other" } as unknown as Input).ok,
  ).toBe(false);
});
