import {
  calculate,
  type ErrorCode,
  type Input,
  operations,
  type Result,
} from "../../../../calculators/src/resident-tax";
import type { TopicAdapter } from "../../topic";
import { parseConstructionField } from "../construction-format";

export const adapter: TopicAdapter<Result, ErrorCode> = {
  id: "resident-tax",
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
  "line",
  "insurance",
  "basic",
  "spouse",
  "dependents",
  "other",
  "total",
  "taxable",
  "levy",
  "credit",
  "rest",
  "relief",
  "city",
  "prefecture",
  "income",
  "perCapita",
  "forest",
  "tax",
] as const;
