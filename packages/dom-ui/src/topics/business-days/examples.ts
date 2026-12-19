import { dateTimeExamples } from "../date-time-topic";
import { adapter } from "./adapter";
import { businessDaysAnswer } from "./view";

export const presentExample = dateTimeExamples(adapter, businessDaysAnswer);
