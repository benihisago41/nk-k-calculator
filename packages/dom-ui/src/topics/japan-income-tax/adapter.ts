import {
  calculate,
  type ErrorCode,
  type Input,
  operations,
  type Result,
} from "../../../../calculators/src/japan-income-tax";
import type { TopicAdapter } from "../../topic";
import { parseConstructionField } from "../construction-format";

export const adapter: TopicAdapter<Result, ErrorCode> = {
  id: "japan-income-tax",
  schemaVersion: 1,
  descriptors: operations,
  parseField: parseConstructionField,
  calculate(operation, fields) {
    return calculate({ ...fields, operation } as Input);
  },
};

/** Working-step arguments that are whole-yen amounts. */
export const moneyArgs = [
  "pay",
  "deduction",
  "earned",
  "adjustment",
  "net",
  "insurance",
  "basic",
  "spouse",
  "dependents",
  "other",
  "total",
  "taxable",
  "less",
  "base",
  "tax",
] as const;
