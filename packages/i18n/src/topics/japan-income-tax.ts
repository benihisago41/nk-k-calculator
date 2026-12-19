import { japanTax } from "../japan-payroll";

export const messages = {
  ...japanTax,
  "japan-income-tax.operation.income-tax-year": "Income tax for a year",
  "japan-income-tax.answer.income-tax-year":
    "Income tax for the year (estimate)",
  "japan-income-tax.working.base":
    "Income tax = {taxable} × {rate}% − {less} = {base} yen.",
  "japan-income-tax.working.total":
    "With the 2.1% surtaxes: {base} × 102.1%, cut to whole hundreds = {tax} yen.",
  "japan-income-tax.visual.caption": "How much of your pay is taxed",
  "japan-income-tax.visual.pay": "Yearly pay",
  "japan-income-tax.visual.outside": "Employment deduction",
  "japan-income-tax.visual.deducted": "Deductions from income",
  "japan-income-tax.visual.taxable": "Taxable income",
  "japan-income-tax.visual.net": "Income after the employment deduction",
  "japan-income-tax.visual.rate": "Highest rate that applies",
  "japan-income-tax.visual.share": "Tax as a share of pay",
  "japan-income-tax.visual.summary":
    "Out of {pay}, {taxable} is taxable and the income tax is {tax}.",
  "japan-income-tax.visual.note":
    "An estimate with the rules for 2026 and 2027 income, as published on 20 December 2026.",
  "japan-income-tax.visual.description":
    "One bar splits yearly pay into the employment deduction, the deductions from income and the taxable income.",
  "japan-income-tax.visual.alternative":
    "Each part, the rate and the tax are listed as exact figures beside the bar.",
  "japan-income-tax.error.invalid-field":
    "Enter pay above zero and the other amounts in whole yen, and from 0 to 20 people in each group.",
  "japan-income-tax.symbol.tax": "income tax with the surtaxes",
  "japan-income-tax.symbol.income": "income after the employment deduction",
  "japan-income-tax.symbol.deductions": "deductions from income in total",
  "japan-income-tax.symbol.rate": "tax rate, 5% to 45%",
  "japan-income-tax.symbol.less": "fixed amount from the quick table",
  "lesson.japan-income-tax.intro.title": "Income tax on pay",
  "lesson.japan-income-tax.intro.body":
    "Income tax in Japan is charged on what is left of a year's pay after several deductions, not on the pay itself. For 2026 and 2027 the employment deduction starts at 740,000 yen and the basic deduction goes up to 1,040,000 yen, so a single person pays none up to 1,780,000 yen of yearly pay.",
  "lesson.japan-income-tax.method.title": "Deduct twice, then apply the rate",
  "lesson.japan-income-tax.method.body":
    "First take the employment deduction from pay. Below 6,600,000 yen the official table works in steps of 4,000 yen. Then take the deductions for social insurance, the basic amount, a spouse and dependents, and cut the rest to whole thousands. The quick table gives the rate and the amount to subtract. Last come the surtaxes of 2.1%, and the result is cut to whole hundreds.",
  "lesson.japan-income-tax.formula": "T = ((I − D) × r − k) × 102.1%",
  "lesson.japan-income-tax.mistakes.title": "Common mistakes",
  "lesson.japan-income-tax.mistakes.body":
    "The rate applies only to the taxable income above each threshold, so a raise never lowers what you keep because of the rate alone. Commuting allowance that is free of income tax is not part of yearly pay here. A dependent under 16 brings no deduction, but still counts for the adjustment on pay above 8,500,000 yen. Age is taken on 31 December.",
  "lesson.japan-income-tax.limits.title": "Assumptions and limits",
  "lesson.japan-income-tax.limits.body":
    "An estimate for people whose only income is pay. Not worked out here: the special deductions for a spouse or a relative aged 19 to 22 who earns more, the deductions for disability, single parents and students, and the extra for relatives aged 70 or over. If you know those amounts, or your life insurance deduction, add them up in Other deductions. Tax credits such as the housing loan credit, hometown tax donations, side income, pensions and retirement pay are not covered. The tax withheld each month follows another table and is settled at the end of the year. Check the exact amount with your employer or tax office.",
  "lesson.japan-income-tax.faq.q":
    "Where do I find my social insurance for the year?",
  "lesson.japan-income-tax.faq.a":
    "It is on the withholding slip your employer gives you after the end of the year. For the current year, add up your pay slips, or estimate it with the social insurance calculator.",
  "lesson.japan-income-tax.sources.title": "Method and references",
  "lesson.japan-income-tax.sources.body":
    "All in Japanese, from the National Tax Agency. Employment deduction: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm . Adjustment: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm . Basic deduction: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm . Spouse: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm . Dependents: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm . Rates: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm . Surtaxes: https://www.nta.go.jp/publication/pamph/gensen/2026kaisei.pdf . Checked on 20 December 2026.",
  "lesson.japan-income-tax.example.1": "Single, 5,000,000 yen a year",
  "lesson.japan-income-tax.example.2":
    "With a spouse and a 17-year-old, 5,000,000 yen",
  "lesson.japan-income-tax.example.3":
    "With a 20-year-old student, 10,000,000 yen",
  "lesson.japan-income-tax.example.4": "Single, 1,780,000 yen: no tax",
} as const;
