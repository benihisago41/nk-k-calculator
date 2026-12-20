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

type Decimal = InstanceType<typeof DecimalValue>;
export type Operation =
  | "average-end-area"
  | "loose-volume"
  | "compacted-volume"
  | "bank-for-fill";
export type Input = { operation: Operation } & Partial<Record<string, string>>;

const field = (id: string, defaultValue: string, unit?: "m" | "m2" | "m3") =>
  ({
    id,
    labelKey: `earthwork-volume.field.${id}`,
    ...(unit ? { unitKey: `earthwork-volume.unit.${unit}` } : {}),
    sign: "nonnegative",
    defaultValue,
    input: "decimal",
  }) as const;

export const operationDescriptors = {
  "average-end-area": {
    id: "average-end-area",
    labelKey: "earthwork-volume.operation.average-end-area",
    fields: [
      field("area1", "12.5", "m2"),
      field("area2", "15.5", "m2"),
      field("distance", "20", "m"),
    ],
    working: [
      {
        messageKey: "earthwork-volume.working.average-end-area",
        arguments: {
          area1: "decimal",
          area2: "decimal",
          distance: "decimal",
          mean: "decimal",
          answer: "decimal",
        },
      },
    ],
  },
  "loose-volume": {
    id: "loose-volume",
    labelKey: "earthwork-volume.operation.loose-volume",
    fields: [field("bank", "100", "m3"), field("looseFactor", "1.2")],
    working: [
      {
        messageKey: "earthwork-volume.working.loose-volume",
        arguments: {
          bank: "decimal",
          looseFactor: "decimal",
          answer: "decimal",
        },
      },
    ],
  },
  "compacted-volume": {
    id: "compacted-volume",
    labelKey: "earthwork-volume.operation.compacted-volume",
    fields: [field("bank", "100", "m3"), field("compactFactor", "0.9")],
    working: [
      {
        messageKey: "earthwork-volume.working.compacted-volume",
        arguments: {
          bank: "decimal",
          compactFactor: "decimal",
          answer: "decimal",
        },
      },
    ],
  },
  "bank-for-fill": {
    id: "bank-for-fill",
    labelKey: "earthwork-volume.operation.bank-for-fill",
    fields: [field("fill", "90", "m3"), field("compactFactor", "0.9")],
    working: [
      {
        messageKey: "earthwork-volume.working.bank-for-fill",
        arguments: {
          fill: "decimal",
          compactFactor: "decimal",
          answer: "decimal",
        },
      },
    ],
  },
} satisfies Record<Operation, OperationDescriptor>;
export const operations = Object.values(operationDescriptors);
export const errorCodes = [
  "invalid-field",
  "out-of-range",
  "factor-range",
  "output-overflow",
] as const;
export type ErrorCode = (typeof errorCodes)[number];
export type Result = {
  calculatorId: "earthwork-volume";
  operation: Operation;
  /** Volume in cubic metres. */
  answer: { kind: "decimal"; value: string };
  working: readonly WorkingStep[];
  /** The quantities the diagram compares, in the order it draws them. */
  visual: {
    kind: "sections" | "soil-states";
    rows: readonly {
      id: "area1" | "area2" | "mean" | "bank" | "loose" | "compacted";
      value: string;
      emphasis: boolean;
    }[];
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
  const { operation } = input;
  const v: Record<string, Decimal> = {};
  for (const { id } of operationDescriptors[operation].fields) {
    const parsed = parseCanonicalDecimal(input[id] ?? "");
    if (!parsed.ok) return failure("invalid-field", id);
    const value = parsed.value;
    if (id === "looseFactor" || id === "compactFactor") {
      // A change factor is a ratio close to one; anything far away is a typo.
      if (value.lt("0.1") || value.gt(10)) return failure("factor-range", id);
    } else if (value.isNegative() || value.gt(1_000_000_000))
      return failure("out-of-range", id);
    v[id] = value;
  }
  const at = (id: string) => v[id] as Decimal;

  let answer: Decimal;
  const rows: {
    id: Result["visual"]["rows"][number]["id"];
    value: Decimal;
    emphasis: boolean;
  }[] = [];
  const extra: Record<string, Decimal> = {};
  if (operation === "average-end-area") {
    const mean = at("area1").add(at("area2")).div(2);
    extra.mean = mean;
    answer = mean.mul(at("distance"));
    rows.push(
      { id: "area1", value: at("area1"), emphasis: false },
      { id: "area2", value: at("area2"), emphasis: false },
      { id: "mean", value: mean, emphasis: true },
    );
  } else if (operation === "loose-volume") {
    answer = at("bank").mul(at("looseFactor"));
    rows.push(
      { id: "bank", value: at("bank"), emphasis: false },
      { id: "loose", value: answer, emphasis: true },
    );
  } else if (operation === "compacted-volume") {
    answer = at("bank").mul(at("compactFactor"));
    rows.push(
      { id: "bank", value: at("bank"), emphasis: false },
      { id: "compacted", value: answer, emphasis: true },
    );
  } else {
    answer = at("fill").div(at("compactFactor"));
    rows.push(
      { id: "compacted", value: at("fill"), emphasis: false },
      { id: "bank", value: answer, emphasis: true },
    );
  }

  const value = decimalOutput(answer);
  if (value === null) return failure("output-overflow");
  const texts = Object.entries({ ...v, ...extra }).map(
    ([id, number]) => [id, decimalOutput(number)] as const,
  );
  const shown = rows.map((row) => ({
    ...row,
    value: decimalOutput(row.value),
  }));
  if (
    texts.some(([, text]) => text === null) ||
    shown.some((row) => row.value === null)
  )
    return failure("output-overflow");

  return {
    ok: true,
    result: {
      calculatorId: "earthwork-volume",
      operation,
      answer: { kind: "decimal", value },
      working: [
        {
          id: "summary",
          messageKey: `earthwork-volume.working.${operation}`,
          args: {
            ...Object.fromEntries(
              texts.map(([id, text]) => [
                id,
                { kind: "decimal" as const, value: text as string },
              ]),
            ),
            answer: { kind: "decimal", value },
          },
        },
      ],
      visual: {
        kind: operation === "average-end-area" ? "sections" : "soil-states",
        rows: shown.map((row) => ({ ...row, value: row.value as string })),
        descriptionKey: "earthwork-volume.visual.description",
        alternativeKey: "earthwork-volume.visual.alternative",
      },
    },
  };
}
