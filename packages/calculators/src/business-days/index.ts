import type { CalculationResult, OperationDescriptor } from "../contracts";
import { DecimalValue as D } from "../numeric/decimal";
import { civilDate, civilDateText } from "../runtime/civil-date";
import {
  type NumericError,
  type NumericResult,
  numericResult,
} from "../runtime/numeric-result";
import { firstYear, japaneseHolidays, lastYear } from "./holidays";

export const errorCodes = [
  "invalid-field",
  "invalid-domain",
  "output-overflow",
] as const;
export type Input = { operation: string } & Record<string, string>;
const ID = "business-days";
export const MAX_DAYS = 500;

const start = (defaultValue: string) =>
  ({
    id: "start",
    labelKey: "business-days.field.start",
    defaultValue,
    input: "text",
  }) as const;
const yearEnd = {
  id: "yearEnd",
  labelKey: "business-days.field.yearEnd",
  defaultValue: "closed",
  input: "choice",
  choices: [
    { id: "closed", labelKey: "business-days.yearEnd.closed" },
    { id: "open", labelKey: "business-days.yearEnd.open" },
  ],
} as const;
const counts = {
  total: "decimal",
  weekends: "decimal",
  holidays: "decimal",
  closures: "decimal",
  business: "decimal",
} as const;

export const operationDescriptors = {
  "count-business-days": {
    id: "count-business-days",
    labelKey: "business-days.operation.count-business-days",
    fields: [
      start("2027-01-01"),
      {
        id: "end",
        labelKey: "business-days.field.end",
        defaultValue: "2027-01-31",
        input: "text",
      },
      yearEnd,
    ],
    working: [
      {
        messageKey: "business-days.working.count-business-days",
        arguments: counts,
      },
    ],
  },
  "add-business-days": {
    id: "add-business-days",
    labelKey: "business-days.operation.add-business-days",
    fields: [
      start("2026-12-25"),
      {
        id: "days",
        labelKey: "business-days.field.days",
        defaultValue: "10",
        input: "integer",
        sign: "nonnegative",
      },
      yearEnd,
    ],
    working: [
      {
        messageKey: "business-days.working.add-business-days",
        arguments: { ...counts, start: "text", date: "text" },
      },
    ],
  },
} satisfies Record<string, OperationDescriptor>;
export const operations = Object.values(operationDescriptors);

function fail(
  code: NumericError,
  field?: string,
): CalculationResult<NumericResult, NumericError> {
  return { ok: false, error: { code, ...(field ? { field } : {}) } };
}

const holidayDays = new Set(
  Object.entries(japaneseHolidays).flatMap(([year, days]) =>
    days.map((day) => civilDate(`${year}-${day}`)?.ordinal),
  ),
);
const firstDay = civilDate(`${firstYear}-01-01`)?.ordinal ?? 0;
const lastDay = civilDate(`${lastYear}-12-31`)?.ordinal ?? 0;

type DayKind = "business" | "weekends" | "holidays" | "closures";
/** Each day has one kind; a holiday on a Saturday or Sunday counts as weekend. */
function dayKind(ordinal: number, closedAtYearEnd: boolean): DayKind {
  // 0001-01-01, ordinal 1, was a Monday.
  const weekday = ordinal % 7;
  if (weekday === 6 || weekday === 0) return "weekends";
  if (holidayDays.has(ordinal)) return "holidays";
  const monthDay = civilDateText(ordinal).slice(5);
  return closedAtYearEnd && (monthDay >= "12-29" || monthDay <= "01-03")
    ? "closures"
    : "business";
}

/**
 * Business days in Japan. Counting includes both the first and the last date.
 * Adding starts from the following day and answers with the calendar days to the
 * date it reaches; `working[0].args.date` holds that date.
 */
export function calculate(
  input: Input,
): CalculationResult<NumericResult, NumericError> {
  const { operation } = input;
  if (!Object.hasOwn(operationDescriptors, operation))
    return fail("invalid-field");
  const from = civilDate(input.start);
  if (!from) return fail("invalid-field", "start");
  if (input.yearEnd !== "closed" && input.yearEnd !== "open")
    return fail("invalid-field", "yearEnd");
  const closed = input.yearEnd === "closed";
  if (from.ordinal < firstDay || from.ordinal > lastDay)
    return fail("invalid-domain", "start");
  const tally = { business: 0, weekends: 0, holidays: 0, closures: 0 };
  const values = () => ({
    total: new D(
      tally.business + tally.weekends + tally.holidays + tally.closures,
    ),
    business: new D(tally.business),
    weekends: new D(tally.weekends),
    holidays: new D(tally.holidays),
    closures: new D(tally.closures),
  });

  if (operation === "count-business-days") {
    const to = civilDate(input.end);
    if (!to) return fail("invalid-field", "end");
    if (to.ordinal < from.ordinal || to.ordinal > lastDay)
      return fail("invalid-domain", "end");
    for (let day = from.ordinal; day <= to.ordinal; day += 1)
      tally[dayKind(day, closed)] += 1;
    return numericResult(ID, operation, new D(tally.business), values());
  }

  if (!/^\d{1,3}$/.test(input.days ?? "")) return fail("invalid-field", "days");
  const wanted = Number(input.days);
  if (wanted < 1 || wanted > MAX_DAYS) return fail("invalid-field", "days");
  let day = from.ordinal;
  while (tally.business < wanted) {
    day += 1;
    if (day > lastDay) return fail("invalid-domain", "days");
    tally[dayKind(day, closed)] += 1;
  }
  const outcome = numericResult(
    ID,
    operation,
    new D(day - from.ordinal),
    values(),
  );
  if (!outcome.ok) return outcome;
  return {
    ok: true,
    result: {
      ...outcome.result,
      working: outcome.result.working.map((step) => ({
        ...step,
        args: {
          ...step.args,
          start: { kind: "text" as const, value: input.start ?? "" },
          date: { kind: "text" as const, value: civilDateText(day) },
        },
      })),
    },
  };
}
