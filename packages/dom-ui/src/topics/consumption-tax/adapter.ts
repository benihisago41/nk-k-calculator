import {
  calculate,
  type ErrorCode,
  type Input,
  operations,
  type Result,
} from "../../../../calculators/src/consumption-tax";
import type { TopicAdapter } from "../../topic";
import { parseConstructionField } from "../construction-format";

export const adapter: TopicAdapter<Result, ErrorCode> = {
  id: "consumption-tax",
  schemaVersion: 1,
  descriptors: operations,
  parseField: parseConstructionField,
  calculate(operation, fields) {
    return calculate({ ...fields, operation } as Input);
  },
};

/** Working-step arguments that are whole-cent (or whole-yen) amounts. */
export const moneyArgs = ["net", "tax", "gross"] as const;
