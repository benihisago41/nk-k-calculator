import {
  calculate,
  type Input,
  operations,
} from "../../../../calculators/src/date-difference";
import type {
  NumericError,
  NumericResult,
} from "../../../../calculators/src/runtime/numeric-result";
import { parseLocaleDecimal } from "../../../../i18n/src/en";
import type { TopicAdapter } from "../../topic";
import { parseDateField } from "../date-input";
export const adapter: TopicAdapter<NumericResult, NumericError> = {
  id: "date-difference",
  schemaVersion: 1,
  descriptors: operations,
  parseField(raw, locale, field) {
    if (field.input === "text") return parseDateField(raw);
    return parseLocaleDecimal(raw, locale);
  },
  calculate(operation, fields) {
    return calculate({ operation, ...fields } as Input);
  },
};
