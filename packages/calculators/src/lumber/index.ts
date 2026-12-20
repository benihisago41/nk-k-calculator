import type {
  CalculationResult,
  OperationDescriptor,
  WorkingStep,
} from "../contracts";
import {
  type DecimalValue,
  decimalOutput,
  parseCanonicalDecimal,
} from "../numeric/decimal";
import { regional } from "../numeric/region";
export type Input = {
  operation: "board-feet" | "cubic-metres";
  thickness: string;
  width: string;
  length: string;
  quantity: string;
};
export const MAX_BOARDS = 10_000;
const working = {
  thickness: "decimal",
  width: "decimal",
  length: "decimal",
  quantity: "decimal",
  perBoard: "decimal",
  answer: "decimal",
} as const;
const fields = (
  section: "in" | "mm",
  run: "ft" | "m",
  thickness: string,
  width: string,
  length: string,
) =>
  [
    {
      id: "thickness",
      labelKey: "lumber.field.thickness",
      unitKey: `lumber.unit.${section}`,
      sign: "nonnegative",
      defaultValue: thickness,
      input: "decimal",
    },
    {
      id: "width",
      labelKey: "lumber.field.width",
      unitKey: `lumber.unit.${section}`,
      sign: "nonnegative",
      defaultValue: width,
      input: "decimal",
    },
    {
      id: "length",
      labelKey: "lumber.field.length",
      unitKey: `lumber.unit.${run}`,
      sign: "nonnegative",
      defaultValue: length,
      input: "decimal",
    },
    {
      id: "quantity",
      labelKey: "lumber.field.quantity",
      defaultValue: "10",
      input: "integer",
    },
  ] as const;
export const operationDescriptors = {
  "board-feet": {
    id: "board-feet",
    labelKey: "lumber.operation.board-feet",
    fields: fields("in", "ft", "1.5", "5.5", "8"),
    working: [{ messageKey: "lumber.working.summary", arguments: working }],
  },
  "cubic-metres": {
    id: "cubic-metres",
    labelKey: "lumber.operation.cubic-metres",
    fields: fields("mm", "m", "105", "105", "3"),
    working: [
      { messageKey: "lumber.working.cubic-metres", arguments: working },
    ],
  },
} satisfies Record<Input["operation"], OperationDescriptor>;
/** The first operation is the one the page opens with. */
export const operations: OperationDescriptor[] = regional(
  [operationDescriptors["board-feet"], operationDescriptors["cubic-metres"]],
  [operationDescriptors["cubic-metres"], operationDescriptors["board-feet"]],
);
export const errorCodes = [
  "invalid-field",
  "out-of-range",
  "output-overflow",
] as const;
export type ErrorCode = (typeof errorCodes)[number];
export type Result = {
  calculatorId: "lumber";
  operation: Input["operation"];
  answer: { kind: "decimal"; value: string };
  working: readonly WorkingStep[];
  visual: {
    kind: "boards";
    /** Total volume, in board feet or cubic metres by operation. */
    answer: string;
    /** Number of boards. */
    reference: string;
    /** Volume of one board. */
    perBoard: string;
    thickness: string;
    width: string;
    length: string;
    descriptionKey: string;
    alternativeKey: string;
  };
};
function failure(
  code: ErrorCode,
  field?: string,
): CalculationResult<Result, ErrorCode> {
  return { ok: false, error: { code, ...(field ? { field } : {}) } };
}
export function calculate(input: Input): CalculationResult<Result, ErrorCode> {
  if (!Object.hasOwn(operationDescriptors, input.operation))
    return failure("invalid-field");
  const v = {} as Record<string, InstanceType<typeof DecimalValue>>;
  for (const id of ["thickness", "width", "length"] as const) {
    const parsed = parseCanonicalDecimal(input[id]);
    if (!parsed.ok) return failure("invalid-field", id);
    if (parsed.value.lt(0.000000000001) || parsed.value.gt(1000000))
      return failure("out-of-range", id);
    v[id] = parsed.value;
  }
  const quantity = parseCanonicalDecimal(input.quantity);
  if (!quantity.ok) return failure("invalid-field", "quantity");
  if (
    quantity.value.lt(1) ||
    quantity.value.gt(MAX_BOARDS) ||
    !/^\d+$/.test(input.quantity)
  )
    return failure("out-of-range", "quantity");
  const { thickness, width, length } = v as Record<
    "thickness" | "width" | "length",
    InstanceType<typeof DecimalValue>
  >;
  const metric = input.operation === "cubic-metres";
  // in × in × ft ÷ 12 gives board feet; mm × mm × m ÷ 1,000,000 gives m³.
  const divisor = metric ? 1_000_000 : 12;
  const product = thickness.mul(width).mul(length);
  const value = decimalOutput(product.mul(quantity.value).div(divisor));
  const ref = decimalOutput(quantity.value);
  const perBoard = decimalOutput(product.div(divisor));
  if (value === null || ref === null || perBoard === null)
    return failure("output-overflow");
  return {
    ok: true,
    result: {
      calculatorId: "lumber",
      operation: input.operation,
      answer: { kind: "decimal", value },
      working: [
        {
          id: "summary",
          messageKey: metric
            ? "lumber.working.cubic-metres"
            : "lumber.working.summary",
          args: {
            thickness: { kind: "decimal", value: thickness.toFixed() },
            width: { kind: "decimal", value: width.toFixed() },
            length: { kind: "decimal", value: length.toFixed() },
            quantity: { kind: "decimal", value: ref },
            perBoard: { kind: "decimal", value: perBoard },
            answer: { kind: "decimal", value },
          },
        },
      ],
      visual: {
        kind: "boards",
        answer: value,
        reference: ref,
        perBoard,
        thickness: thickness.toFixed(),
        width: width.toFixed(),
        length: length.toFixed(),
        descriptionKey: "lumber.visual.description",
        alternativeKey: "lumber.visual.alternative",
      },
    },
  };
}
