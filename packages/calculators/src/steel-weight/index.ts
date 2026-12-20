import type {
  CalculationResult,
  OperationDescriptor,
  WorkingStep,
} from "../contracts";
import {
  DecimalValue,
  decimalOutput,
  parseCanonicalDecimal,
} from "../numeric/decimal";

type Decimal = InstanceType<typeof DecimalValue>;
const PI = new DecimalValue(
  "3.14159265358979323846264338327950288419716939937510",
);
/** Steel: 7.85 g/cm³, so a 1 mm thick sheet weighs 7.85 kg/m². */
export const STEEL_DENSITY = "7.85";

/** Unit mass of deformed bars, kg/m (JIS G 3112 nominal values). */
export const rebarUnitMass = {
  d10: "0.560",
  d13: "0.995",
  d16: "1.56",
  d19: "2.25",
  d22: "3.04",
  d25: "3.98",
  d29: "5.04",
  d32: "6.23",
  d35: "7.51",
  d38: "8.95",
  d41: "10.5",
  d51: "15.9",
} as const;
export type RebarSize = keyof typeof rebarUnitMass;

export type Operation = "rebar" | "steel-plate" | "round-bar" | "steel-pipe";
export type Input = { operation: Operation } & Partial<Record<string, string>>;

const measure = (id: string, unit: "mm" | "m", defaultValue: string) =>
  ({
    id,
    labelKey: `steel-weight.field.${id}`,
    unitKey: `steel-weight.unit.${unit}`,
    sign: "nonnegative",
    defaultValue,
    input: "decimal",
  }) as const;
const quantity = (defaultValue: string) =>
  ({
    id: "quantity",
    labelKey: "steel-weight.field.quantity",
    defaultValue,
    input: "integer",
    sign: "nonnegative",
  }) as const;
const common = {
  quantity: "decimal",
  unitMass: "decimal",
  each: "decimal",
  answer: "decimal",
} as const;

export const operationDescriptors = {
  rebar: {
    id: "rebar",
    labelKey: "steel-weight.operation.rebar",
    fields: [
      {
        id: "size",
        labelKey: "steel-weight.field.size",
        defaultValue: "d13",
        input: "choice",
        choices: (Object.keys(rebarUnitMass) as RebarSize[]).map((id) => ({
          id,
          labelKey: `steel-weight.size.${id}`,
        })),
      },
      measure("length", "m", "6"),
      quantity("100"),
    ],
    working: [
      {
        messageKey: "steel-weight.working.rebar",
        arguments: { ...common, size: "message", length: "decimal" },
      },
    ],
  },
  "steel-plate": {
    id: "steel-plate",
    labelKey: "steel-weight.operation.steel-plate",
    fields: [
      measure("thickness", "mm", "6"),
      measure("width", "mm", "914"),
      measure("plateLength", "mm", "1829"),
      quantity("1"),
    ],
    working: [
      {
        messageKey: "steel-weight.working.steel-plate",
        arguments: {
          ...common,
          thickness: "decimal",
          width: "decimal",
          plateLength: "decimal",
        },
      },
    ],
  },
  "round-bar": {
    id: "round-bar",
    labelKey: "steel-weight.operation.round-bar",
    fields: [
      measure("diameter", "mm", "16"),
      measure("length", "m", "5.5"),
      quantity("10"),
    ],
    working: [
      {
        messageKey: "steel-weight.working.round-bar",
        arguments: { ...common, diameter: "decimal", length: "decimal" },
      },
    ],
  },
  "steel-pipe": {
    id: "steel-pipe",
    labelKey: "steel-weight.operation.steel-pipe",
    fields: [
      measure("diameter", "mm", "48.6"),
      measure("wall", "mm", "2.4"),
      measure("length", "m", "6"),
      quantity("10"),
    ],
    working: [
      {
        messageKey: "steel-weight.working.steel-pipe",
        arguments: {
          ...common,
          diameter: "decimal",
          wall: "decimal",
          length: "decimal",
        },
      },
    ],
  },
} satisfies Record<Operation, OperationDescriptor>;
export const operations = Object.values(operationDescriptors);
export const errorCodes = [
  "invalid-field",
  "out-of-range",
  "wall-too-thick",
  "output-overflow",
] as const;
export type ErrorCode = (typeof errorCodes)[number];
export type Result = {
  calculatorId: "steel-weight";
  operation: Operation;
  /** Total mass (kg). */
  answer: { kind: "decimal"; value: string };
  working: readonly WorkingStep[];
  visual: {
    kind: "pieces";
    /** kg/m² for a plate, kg/m for every bar and pipe. */
    unitMass: string;
    /** Mass of one piece (kg). */
    each: string;
    quantity: string;
    answer: string;
    descriptionKey: string;
    alternativeKey: string;
  };
};

function failure(
  code: ErrorCode,
  field?: string,
): { ok: false; error: { code: ErrorCode; field?: string } } {
  return { ok: false, error: { code, ...(field ? { field } : {}) } };
}

export function calculate(input: Input): CalculationResult<Result, ErrorCode> {
  if (!Object.hasOwn(operationDescriptors, input.operation))
    return failure("invalid-field");
  const { operation } = input;
  const v: Record<string, Decimal> = {};
  for (const field of operationDescriptors[operation].fields) {
    if (field.input === "choice") continue;
    const parsed = parseCanonicalDecimal(input[field.id] ?? "");
    if (!parsed.ok) return failure("invalid-field", field.id);
    const whole = field.input === "integer";
    if (whole && !parsed.value.isInteger())
      return failure("invalid-field", field.id);
    if (
      parsed.value.lte(0) ||
      parsed.value.gt(whole ? 1_000_000 : 100_000) ||
      (!whole && parsed.value.lt("0.001"))
    )
      return failure("out-of-range", field.id);
    v[field.id] = parsed.value;
  }
  const at = (id: string) => v[id] as Decimal;

  let unitMass: Decimal;
  let each: Decimal;
  let size: RebarSize | undefined;
  if (operation === "rebar") {
    if (!Object.hasOwn(rebarUnitMass, input.size ?? ""))
      return failure("invalid-field", "size");
    size = input.size as RebarSize;
    unitMass = new DecimalValue(rebarUnitMass[size]);
    each = unitMass.mul(at("length"));
  } else if (operation === "steel-plate") {
    unitMass = at("thickness").mul(STEEL_DENSITY);
    each = unitMass.mul(at("width")).mul(at("plateLength")).div(1_000_000);
  } else {
    // Cross-section in mm² × 7.85 ÷ 1000 gives kg per metre.
    const diameter = at("diameter");
    let section = PI.mul(diameter).mul(diameter).div(4);
    if (operation === "steel-pipe") {
      const wall = at("wall");
      if (wall.mul(2).gte(diameter)) return failure("wall-too-thick", "wall");
      section = PI.mul(wall).mul(diameter.sub(wall));
    }
    unitMass = section.mul(STEEL_DENSITY).div(1000);
    each = unitMass.mul(at("length"));
  }
  const count = at("quantity");
  const texts = {
    unitMass: decimalOutput(unitMass),
    each: decimalOutput(each),
    answer: decimalOutput(each.mul(count)),
    quantity: count.toFixed(),
  };
  const { answer, each: eachText, unitMass: unitText } = texts;
  if (answer === null || eachText === null || unitText === null)
    return failure("output-overflow");

  return {
    ok: true,
    result: {
      calculatorId: "steel-weight",
      operation,
      answer: { kind: "decimal", value: answer },
      working: [
        {
          id: "summary",
          messageKey: `steel-weight.working.${operation}`,
          args: {
            ...Object.fromEntries(
              Object.entries(v).map(([id, value]) => [
                id,
                { kind: "decimal" as const, value: value.toFixed() },
              ]),
            ),
            ...(size
              ? {
                  size: {
                    kind: "message" as const,
                    key: `steel-weight.size.${size}`,
                  },
                }
              : {}),
            unitMass: { kind: "decimal", value: unitText },
            each: { kind: "decimal", value: eachText },
            answer: { kind: "decimal", value: answer },
          },
        },
      ],
      visual: {
        kind: "pieces",
        unitMass: unitText,
        each: eachText,
        quantity: texts.quantity,
        answer,
        descriptionKey: "steel-weight.visual.description",
        alternativeKey: "steel-weight.visual.alternative",
      },
    },
  };
}
