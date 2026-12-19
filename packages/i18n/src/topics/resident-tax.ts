import { japanTax } from "../japan-payroll";

export const messages = {
  ...japanTax,
  "resident-tax.operation.resident-tax-year": "Resident tax for a year",
  "resident-tax.answer.resident-tax-year":
    "Resident tax for the year (estimate)",
  "resident-tax.working.exempt":
    "Income of {net} yen is not above the {line} yen line, so no resident tax is charged.",
  "resident-tax.working.flat":
    "Income of {net} yen is not above the {line} yen line, so there is no tax on income, only the per-capita levy and the forest tax.",
  "resident-tax.working.levy": "Tax on income = {taxable} × 10% = {levy} yen.",
  "resident-tax.working.credit":
    "Less the adjustment credit: {levy} − {credit} = {rest} yen.",
  "resident-tax.working.relief":
    "Tax may not leave less income than {line} yen, so {relief} yen more comes off.",
  "resident-tax.working.split":
    "Each cut to whole hundreds: city {city} yen, prefecture {prefecture} yen.",
  "resident-tax.working.total":
    "Total = tax on income {income} + per-capita levy {perCapita} + forest tax {forest} = {tax} yen.",
  "resident-tax.visual.caption": "What the bill is made of",
  "resident-tax.visual.city": "Tax on income, city",
  "resident-tax.visual.prefecture": "Tax on income, prefecture",
  "resident-tax.visual.perCapita": "Per-capita levy",
  "resident-tax.visual.forest": "Forest environment tax",
  "resident-tax.visual.net": "Income after the employment deduction",
  "resident-tax.visual.taxable": "Taxable income",
  "resident-tax.visual.per-month": "A twelfth of the year",
  "resident-tax.visual.share": "Tax as a share of pay",
  "resident-tax.visual.summary":
    "Yearly pay of {pay} leads to resident tax of {total} for the year.",
  "resident-tax.visual.note":
    "An estimate for the bill from June 2027 on 2026 income, with the standard rates, as published on 20 December 2026. Some places charge a little more.",
  "resident-tax.visual.description":
    "Bars compare the city and prefecture tax on income, the per-capita levy and the forest environment tax on one scale.",
  "resident-tax.visual.alternative":
    "Every part, the income and the taxable income are listed as exact yen amounts beside the bars.",
  "resident-tax.error.invalid-field":
    "Enter pay above zero and the other amounts in whole yen, and from 0 to 20 people in each group.",
  "resident-tax.symbol.tax": "resident tax with the forest tax",
  "resident-tax.symbol.income": "income after the employment deduction",
  "resident-tax.symbol.deductions": "deductions from income in total",
  "resident-tax.symbol.credit": "adjustment credit",
  "lesson.resident-tax.intro.title": "Resident tax on last year's pay",
  "lesson.resident-tax.intro.body":
    "Resident tax goes to the city and the prefecture where you live on 1 January. It is based on the income of the year before and is taken from pay from June to May. Most of it is 10% of taxable income. A flat 5,000 yen is added: the per-capita levy of 4,000 yen and the forest environment tax of 1,000 yen.",
  "lesson.resident-tax.method.title": "Ten percent, less a small credit",
  "lesson.resident-tax.method.body":
    "Income is worked out as for income tax, but the deductions are smaller: 430,000 yen basic and 330,000 yen for a spouse or most dependents. The adjustment credit makes up for that gap and is at least 2,500 yen for most people. The city takes 6% and the prefecture 4%, each cut to whole hundreds. If income is at or below a set line, part or all of the tax is not charged.",
  "lesson.resident-tax.formula": "T = (I − D) × 10% − C + 5,000",
  "lesson.resident-tax.mistakes.title": "Common mistakes",
  "lesson.resident-tax.mistakes.body":
    "Enter last year's pay to estimate this year's bill. After a raise or after leaving a job, the bill still follows the year before. Do not copy the deductions from your income tax: those for life insurance and some others are smaller here. A dependent under 16 brings no deduction, but does raise the line below which no tax is charged.",
  "lesson.resident-tax.limits.title": "Assumptions and limits",
  "lesson.resident-tax.limits.body":
    "An estimate for people whose only income is pay, with the standard rates. Many prefectures add 500 yen or so to the per-capita levy, and a few places use other rates. The line for the per-capita levy is that of Tokyo's 23 wards and is lower in some towns. Not covered: the special deductions for a spouse or a relative aged 19 to 22 who earns more, the separate exemption for minors, people with disabilities and single parents, the extra for relatives aged 70 or over, hometown tax donations, the housing loan credit and other income. Check the exact amount on your tax notice or with your city.",
  "lesson.resident-tax.faq.q": "Why is there no resident tax in my first job?",
  "lesson.resident-tax.faq.a":
    "The bill follows the income of the year before. With little or no income that year there is nothing to pay, and the first bill usually starts in June of your second year.",
  "lesson.resident-tax.sources.title": "Method and references",
  "lesson.resident-tax.sources.body":
    "All in Japanese. Rates, Ministry of Internal Affairs and Communications: https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html . Exemption lines, Tokyo: https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju . Deductions, Kita City: https://www.city.kita.lg.jp/living/tax/1001899/1001911/1001915.html . Adjustment credit, Hirakawa City: https://www.city.hirakawa.lg.jp/kurashi/zeikin/kojin/zeiritsukoujyo.html . Employment deduction: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm . Checked on 20 December 2026.",
  "lesson.resident-tax.example.1": "Single, 5,000,000 yen a year",
  "lesson.resident-tax.example.2":
    "With a spouse and a 17-year-old, 5,000,000 yen",
  "lesson.resident-tax.example.3": "Single, 1,190,000 yen: no tax",
  "lesson.resident-tax.example.4":
    "Just above the line with a spouse, 1,861,000 yen",
} as const;
