import { japanHousehold, japanPayroll } from "../japan-payroll";

export const messages = {
  ...japanPayroll,
  ...japanHousehold,
  "take-home-pay.operation.kyokai-year": "Kyokai Kenpo",
  "take-home-pay.operation.union-year": "Other insurer",
  "take-home-pay.field.monthly": "Monthly pay before deductions",
  "take-home-pay.field.bonus": "One bonus before deductions",
  "take-home-pay.field.times": "Bonuses a year, 0 to 3",
  "take-home-pay.unit.times": "a year",
  "take-home-pay.answer.kyokai-year": "Take-home pay for a year (estimate)",
  "take-home-pay.answer.union-year": "Take-home pay for a year (estimate)",
  "take-home-pay.working.gross":
    "Yearly pay = {monthly} × 12 + {bonus} × {times} = {gross} yen.",
  "take-home-pay.working.insurance":
    "Social insurance = {perMonth} a month × 12 + {onBonuses} on bonuses = {insurance} yen.",
  "take-home-pay.working.income-tax":
    "Income tax: income {net}, taxable {taxable}, tax {tax} yen.",
  "take-home-pay.working.resident-tax":
    "Resident tax: income {net}, taxable {taxable}, tax {tax} yen.",
  "take-home-pay.working.total":
    "Take-home pay = {gross} − {insurance} − {incomeTax} − {residentTax} = {takeHome} yen.",
  "take-home-pay.visual.caption": "Where your yearly pay goes",
  "take-home-pay.visual.gross": "Yearly pay",
  "take-home-pay.visual.take-home": "Take-home pay",
  "take-home-pay.visual.insurance": "Social insurance",
  "take-home-pay.visual.income-tax": "Income tax",
  "take-home-pay.visual.resident-tax": "Resident tax",
  "take-home-pay.visual.per-month": "Average over 12 months, with bonuses",
  "take-home-pay.visual.share": "Share you keep",
  "take-home-pay.visual.withheld": "Taken off in total",
  "take-home-pay.visual.summary":
    "Out of {gross} a year, {takeHome} is left, or {perMonth} a month on average.",
  "take-home-pay.visual.note":
    "An estimate with fiscal 2026 insurance rates and the tax rules for 2026 income, as published on 20 December 2026. It will not match a monthly pay slip.",
  "take-home-pay.visual.description":
    "One bar splits yearly pay into take-home pay, social insurance, income tax and resident tax.",
  "take-home-pay.visual.alternative":
    "Each part and its share of pay are listed as exact figures beside the bar.",
  "take-home-pay.error.invalid-field":
    "Enter monthly pay above zero in whole yen, 0 to 3 bonuses, 0 to 20 people in each group, and rates from 0 to 20% with up to five decimal places.",
  "take-home-pay.symbol.take-home": "take-home pay for the year",
  "take-home-pay.symbol.gross": "pay for the year before deductions",
  "take-home-pay.symbol.insurance": "your share of social insurance",
  "take-home-pay.symbol.income-tax": "income tax with the surtaxes",
  "take-home-pay.symbol.resident-tax": "resident tax with the forest tax",
  "lesson.take-home-pay.intro.title": "From gross pay to take-home pay",
  "lesson.take-home-pay.intro.body":
    "Three things come off an employee's pay in Japan: social insurance, income tax and resident tax. This calculator works out each for a whole year, bonuses included, and shows what is left. For a single person under 40 earning 4 to 7 million yen a year, that is about 75 to 80% of gross pay.",
  "lesson.take-home-pay.method.title": "Insurance first, then the two taxes",
  "lesson.take-home-pay.method.body":
    "Social insurance is worked out for a month and for each bonus, then added up for the year. It is deducted from income before both taxes, so it has to come first. Income tax and resident tax then use the same yearly pay and family, each with its own deductions and rates. The social insurance, income tax and resident tax calculators show each part in detail.",
  "lesson.take-home-pay.formula": "N = G − S − I − R",
  "lesson.take-home-pay.mistakes.title": "Common mistakes",
  "lesson.take-home-pay.mistakes.body":
    "The monthly average includes the bonuses, so it is higher than what reaches you in a month without one. Income tax on a pay slip follows a monthly table and is settled at the end of the year, so one slip will not match. Leave out commuting allowance: it is mostly free of income tax, although it can raise social insurance.",
  "lesson.take-home-pay.limits.title": "Assumptions and limits",
  "lesson.take-home-pay.limits.body":
    "An estimate for employees under 70 with one employer, the same pay all year and no other income. Resident tax is worked out as if last year's pay was the same, so it is too high for a first job and too low after a pay cut. The current insurance rates are used for all 12 months, and all bonuses are taken to fall in different months of one fiscal year. Life insurance, the housing loan credit, hometown tax donations, the special deductions for a spouse or relative who earns more, and company deductions such as union dues or rent are not covered. Check exact amounts with your employer.",
  "lesson.take-home-pay.faq.q": "Why does a raise add less than I expect?",
  "lesson.take-home-pay.faq.a":
    "Insurance and both taxes rise with pay, so only part of a raise reaches you. Social insurance also moves in steps, so a small raise that crosses into the next grade can cost more in premiums than the one before.",
  "lesson.take-home-pay.sources.title": "Method and references",
  "lesson.take-home-pay.sources.body":
    "All in Japanese. Health insurance rates: https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/index.html . Pension: https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html . Employment insurance: https://www.mhlw.go.jp/content/001692566.pdf . Income tax: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm . Resident tax: https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html . Checked on 20 December 2026.",
  "lesson.take-home-pay.example.1": "300,000 yen a month with two bonuses",
  "lesson.take-home-pay.example.2":
    "A health insurance society, no bonus, with a spouse",
  "lesson.take-home-pay.example.3":
    "Aged 40 to 64 with a young child, 1,000,000 yen a month",
} as const;
