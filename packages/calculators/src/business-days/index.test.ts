import { expect, test } from "bun:test";
import { civilDate, civilDateText } from "../runtime/civil-date";
import { japaneseHolidays } from "./holidays";
import { calculate, type Input } from "./index";

const run = (input: Record<string, string>) => {
  const output = calculate({ yearEnd: "closed", ...input } as unknown as Input);
  if (!output.ok) throw new Error(output.error.code);
  const args = output.result.working[0]?.args ?? {};
  return {
    answer: output.result.answer.value,
    date: args.date as { value: string } | undefined,
  };
};
const count = (start: string, end: string, yearEnd = "closed") =>
  run({ operation: "count-business-days", start, end, yearEnd }).answer;
const add = (start: string, days: string, yearEnd = "closed") =>
  run({ operation: "add-business-days", start, days, yearEnd }).date?.value;

test("ordinal dates convert back to text", () => {
  for (const text of ["0001-01-01", "1970-01-01", "2024-02-29", "2027-12-31"])
    expect(civilDateText(civilDate(text)?.ordinal ?? 0)).toBe(text);
});

test("the holiday table has the official number of days each year", () => {
  expect(
    Object.fromEntries(
      Object.entries(japaneseHolidays).map(([y, d]) => [y, new Set(d).size]),
    ),
  ).toEqual({ 2024: 21, 2025: 19, 2026: 18, 2027: 17 });
});

// Worked out by hand from the weekday of each date.
test("counts both the first and the last date", () => {
  // 31 days − 10 Saturdays and Sundays − 1 January − 11 January.
  expect(count("2027-01-01", "2027-01-31")).toBe("19");
  // 30 days − 8 weekend days − 21, 22 and 23 September.
  expect(count("2026-09-01", "2026-09-30")).toBe("19");
  expect(count("2026-12-21", "2026-12-21")).toBe("1");
  expect(count("2026-12-20", "2026-12-20")).toBe("0");
});

test("the year-end closure is optional", () => {
  // Monday 28 December to Monday 4 January; Friday 1 January is a holiday.
  expect(count("2026-12-28", "2027-01-04", "closed")).toBe("2");
  expect(count("2026-12-28", "2027-01-04", "open")).toBe("5");
});

test("adds business days from the following day", () => {
  expect(add("2026-12-18", "1")).toBe("2026-12-21");
  // 30 Apr, 1 May, 7, 8, 11 May: the May holidays are skipped.
  expect(add("2026-04-28", "5")).toBe("2026-05-11");
  // 28 Dec, 4 Jan, 5 Jan.
  expect(add("2026-12-25", "3")).toBe("2027-01-05");
  expect(add("2026-12-25", "3", "open")).toBe("2026-12-30");
});

test("refuses dates outside the published holiday table", () => {
  const input = {
    operation: "count-business-days",
    start: "2027-01-01",
    end: "2027-01-31",
    yearEnd: "closed",
  };
  const error = (change: Record<string, string>) => {
    const output = calculate({ ...input, ...change } as unknown as Input);
    return output.ok ? null : output.error;
  };
  expect(error({ start: "2023-12-31" })).toEqual({
    code: "invalid-domain",
    field: "start",
  });
  expect(error({ end: "2028-01-01" })).toEqual({
    code: "invalid-domain",
    field: "end",
  });
  expect(error({ end: "2026-12-31" })).toEqual({
    code: "invalid-domain",
    field: "end",
  });
  expect(error({ start: "2027-02-30" })).toEqual({
    code: "invalid-field",
    field: "start",
  });
  const operation = "add-business-days";
  expect(error({ operation, start: "2027-12-28", days: "2" })).toEqual({
    code: "invalid-domain",
    field: "days",
  });
  expect(error({ operation, days: "0" })).toEqual({
    code: "invalid-field",
    field: "days",
  });
  expect(error({ yearEnd: "maybe" })?.field).toBe("yearEnd");
});
