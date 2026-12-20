export const messages = {
  "business-days.operation.count-business-days": "Count business days",
  "business-days.operation.add-business-days": "Add business days",
  "business-days.field.start": "Start date",
  "business-days.field.end": "End date",
  "business-days.field.days": "Business days to add",
  "business-days.field.yearEnd": "29 December to 3 January",
  "business-days.yearEnd.closed": "Closed",
  "business-days.yearEnd.open": "Open",
  "business-days.field.total": "calendar days",
  "business-days.field.business": "business days",
  "business-days.field.weekends": "Saturdays and Sundays",
  "business-days.field.holidays": "holidays on weekdays",
  "business-days.field.closures": "year-end closure",
  "business-days.result": "Result",
  "business-days.answer.one": "{days} business day",
  "business-days.answer.other": "{days} business days",
  "business-days.answer.date": "{date} ({weekday})",
  "business-days.working.count-business-days":
    "{total} calendar days − {weekends} Saturdays and Sundays − {holidays} weekday holidays − {closures} year-end closure days = {business} business days",
  "business-days.working.add-business-days":
    "From the day after {start}, {total} calendar days − {weekends} Saturdays and Sundays − {holidays} weekday holidays − {closures} year-end closure days = {business} business days, which ends on {date}",
  "business-days.error.invalid-field":
    "Enter real dates as YYYY-MM-DD, for example 2026-10-11, and 1 to 500 business days.",
  "business-days.error.invalid-domain":
    "Holidays are known from 2024-01-01 to 2027-12-31. Keep every date in that range, with the end on or after the start.",
  "business-days.error.output-overflow":
    "The result is outside the supported range.",
  "business-days.visual.caption": "What the period is made of",
  "business-days.visual.total": "Calendar days",
  "business-days.visual.days": "{days} days",
  "business-days.visual.summary":
    "{total} calendar days: {business} business days, {weekends} Saturdays and Sundays, {holidays} weekday holidays and {closures} year-end closure days.",
  "business-days.visual.description":
    "A bar splits the calendar days into business days, Saturdays and Sundays, weekday holidays and the year-end closure.",
  "business-days.visual.alternative":
    "The number of days of each kind is listed beside the bar.",
  "lesson.business-days.intro.title": "Business days in Japan",
  "lesson.business-days.intro.body":
    "A business day here is a day that is not a Saturday, a Sunday or a Japanese national holiday. You can also leave out 29 December to 3 January, when government offices in Japan are closed.",
  "lesson.business-days.method.title": "Count a period or find a date",
  "lesson.business-days.method.body":
    "Count business days includes both the start and the end date. Add business days starts from the following day, so one business day after a Friday is normally the next Monday.",
  "lesson.business-days.formula": "B = D − W − H − Y",
  "lesson.business-days.example.1": "September 2026",
  "lesson.business-days.example.2":
    "Five business days across the May holidays",
  "lesson.business-days.example.3": "Three business days across the new year",
  "lesson.business-days.mistakes.title": "Common mistakes",
  "lesson.business-days.mistakes.body":
    "A holiday that falls on a Sunday moves to the next day that is not a holiday; a holiday on a Saturday does not move. Check whether a contract counts the first day, because this changes the result by one.",
  "lesson.business-days.limits.title": "Limits and assumptions",
  "lesson.business-days.limits.body":
    "Dates from 1 January 2024 to 31 December 2027, the last year the Cabinet Office has published. Company holidays, summer breaks, bank rules and working Saturdays are not included. Check the calendar of the office or company before you rely on a deadline.",
  "lesson.business-days.faq.q": "Why can I not use a date in 2028?",
  "lesson.business-days.faq.a":
    "The government announces the dates of the spring and autumn equinox holidays in February of the year before. Until then, the 2028 holidays are not official.",
  "lesson.business-days.sources.title": "Sources",
  "lesson.business-days.sources.body":
    "Cabinet Office of Japan, national holidays (in Japanese): https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html . Year-end closure: Act on Holidays of Administrative Organs, Act No. 91 of 1988: https://laws.e-gov.go.jp/law/363AC0000000091 . Checked on 20 December 2026. The examples are independent checks of the count.",
} as const;
