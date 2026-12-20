import { expect, test } from "bun:test";
import { calculate, type Input } from "./index";

const weigh = (input: Record<string, string>) => {
  const output = calculate(input as Input);
  if (!output.ok) throw new Error(output.error.code);
  return output.result;
};

test("deformed bars use the published unit mass", () => {
  // 0.995 kg/m × 6 m = 5.97 kg; × 100 = 597 kg.
  const result = weigh({
    operation: "rebar",
    size: "d13",
    length: "6",
    quantity: "100",
  });
  expect(result.visual.each).toBe("5.97");
  expect(result.answer.value).toBe("597");
});

test("plates weigh 7.85 kg per square metre and millimetre", () => {
  // 10 × 1000 × 2000 mm = 0.02 m³; × 7,850 kg/m³ = 157 kg.
  const result = weigh({
    operation: "steel-plate",
    thickness: "10",
    width: "1000",
    plateLength: "2000",
    quantity: "3",
  });
  expect(result.visual.unitMass).toBe("78.5");
  expect(result.visual.each).toBe("157");
  expect(result.answer.value).toBe("471");
});

test("round bars and pipes agree with independent section areas", () => {
  // Round bar Ø16: 201.0619 mm² → 1.578336 kg/m (published tables: 1.58).
  const bar = weigh({
    operation: "round-bar",
    diameter: "16",
    length: "1",
    quantity: "1",
  });
  expect(Number(bar.answer.value)).toBeCloseTo(1.578336, 5);
  // Pipe 48.6 × 2.4: 0.02466 × 2.4 × 46.2 = 2.734 kg/m (JIS G 3444: 2.73).
  const pipe = weigh({
    operation: "steel-pipe",
    diameter: "48.6",
    wall: "2.4",
    length: "1",
    quantity: "1",
  });
  expect(Number(pipe.answer.value)).toBeCloseTo(2.7345, 3);
});

test("rejects impossible pieces", () => {
  const pipe = {
    operation: "steel-pipe",
    diameter: "20",
    wall: "10",
    length: "1",
    quantity: "1",
  };
  expect(calculate(pipe as unknown as Input)).toEqual({
    ok: false,
    error: { code: "wall-too-thick", field: "wall" },
  });
  expect(calculate({ ...pipe, wall: "0" } as unknown as Input)).toEqual({
    ok: false,
    error: { code: "out-of-range", field: "wall" },
  });
  expect(
    calculate({ ...pipe, wall: "2", quantity: "1.5" } as unknown as Input),
  ).toEqual({ ok: false, error: { code: "invalid-field", field: "quantity" } });
  expect(
    calculate({
      operation: "rebar",
      size: "d11",
      length: "1",
      quantity: "1",
    }),
  ).toEqual({ ok: false, error: { code: "invalid-field", field: "size" } });
  expect(calculate({ operation: "other" } as unknown as Input).ok).toBe(false);
});
