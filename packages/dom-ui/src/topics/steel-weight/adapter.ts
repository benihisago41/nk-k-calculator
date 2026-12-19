import {
  calculate,
  type ErrorCode,
  type Input,
  operations,
  type Result,
} from "../../../../calculators/src/steel-weight";
import type { TopicAdapter } from "../../topic";
import { parseConstructionField } from "../construction-format";

export const adapter: TopicAdapter<Result, ErrorCode> = {
  id: "steel-weight",
  schemaVersion: 1,
  descriptors: operations,
  parseField: parseConstructionField,
  calculate(operation, fields) {
    return calculate({ ...fields, operation } as Input);
  },
};
