import { expect, test } from "bun:test";
import { canonicalDate, japaneseDateHint } from "./date-input";

test("accepts the usual ways of writing a date in Japan", () => {
  for (const raw of [
    "2026-01-05",
    "2026/1/5",
    "2026.1.5",
    "2026年1月5日",
    "２０２６／１／５",
    " 2026-1-5 ",
  ])
    expect(canonicalDate(raw)).toBe("2026-01-05");
});

test("leaves unreadable dates for the engine to reject", () => {
  expect(canonicalDate("")).toBe("");
  expect(canonicalDate("2026/1-5")).toBe("2026/1-5");
  expect(canonicalDate("1/5/2026")).toBe("1/5/2026");
});

test("shows the era date and the fiscal year", () => {
  expect(japaneseDateHint("2026/10/11")).toEqual({
    era: "令和8年10月11日",
    weekday: "日",
    fiscalYear: "2026",
  });
  expect(japaneseDateHint("2027-03-31")?.fiscalYear).toBe("2026");
  expect(japaneseDateHint("2027-04-01")?.fiscalYear).toBe("2027");
  // Reiwa began on 1 May 2019.
  expect(japaneseDateHint("2019-04-30")?.era).toBe("平成31年4月30日");
  expect(japaneseDateHint("2019-05-01")?.era).toContain("令和");
  expect(japaneseDateHint("1872-12-31")).toBeNull();
  expect(japaneseDateHint("2026-02-30")).toBeNull();
});
