import {
  calculate,
  type Input,
  operations,
} from "../../../../calculators/src/business-days";
import type {
  NumericError,
  NumericResult,
} from "../../../../calculators/src/runtime/numeric-result";
import type { TopicAdapter } from "../../topic";
import { parseConstructionField } from "../construction-format";
import { parseDateField } from "../date-input";

export const adapter: TopicAdapter<NumericResult, NumericError> = {
  id: "business-days",
  schemaVersion: 1,
  descriptors: operations,
  parseField(raw, locale, field) {
    return field.input === "text"
      ? parseDateField(raw)
      : parseConstructionField(raw, locale, field);
  },
  calculate(operation, fields) {
    return calculate({ ...fields, operation } as Input);
  },
};
