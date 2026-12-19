import {
  calculate,
  type ErrorCode,
  type Input,
  operations,
  type Result,
} from "../../../../calculators/src/take-home-pay";
import type { TopicAdapter } from "../../topic";
import { parseConstructionField } from "../construction-format";

export const adapter: TopicAdapter<Result, ErrorCode> = {
  id: "take-home-pay",
  schemaVersion: 1,
  descriptors: operations,
  parseField: parseConstructionField,
  calculate(operation, fields) {
    return calculate({ ...fields, operation } as Input);
  },
};

/** Working-step arguments that are whole-yen amounts. */
export const moneyArgs = [
  "monthly",
  "bonus",
  "gross",
  "perMonth",
  "onBonuses",
  "insurance",
  "net",
  "taxable",
  "tax",
  "incomeTax",
  "residentTax",
  "takeHome",
] as const;
