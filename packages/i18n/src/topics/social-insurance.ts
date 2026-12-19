import { japanPayroll } from "../japan-payroll";

export const messages = {
  ...japanPayroll,
  "social-insurance.operation.kyokai-monthly": "Kyokai Kenpo: monthly pay",
  "social-insurance.operation.kyokai-bonus": "Kyokai Kenpo: bonus",
  "social-insurance.operation.union-monthly": "Other insurer: monthly pay",
  "social-insurance.field.monthly":
    "Monthly pay before deductions, with commuting allowance",
  "social-insurance.field.bonus": "Bonus before deductions, one payment",
  "social-insurance.field.prefecture": "Prefecture of your insurer's branch",
  "social-insurance.field.age": "Age",
  "social-insurance.field.business": "Type of business",
  "social-insurance.field.healthRate": "Your health insurance rate",
  "social-insurance.field.careRate": "Your care insurance rate, 0 if none",
  "social-insurance.answer.kyokai-monthly":
    "Your share for one month (estimate)",
  "social-insurance.answer.kyokai-bonus": "Your share of one bonus (estimate)",
  "social-insurance.answer.union-monthly":
    "Your share for one month (estimate)",
  "social-insurance.working.base-monthly":
    "Pay of {pay} yen gives standard monthly pay of {health} yen for health insurance and {pension} yen for pension.",
  "social-insurance.working.base-bonus":
    "A bonus of {pay} yen gives a standard bonus of {health} yen for health insurance and {pension} yen for pension.",
  "social-insurance.working.health":
    "Health insurance = {base} × {rate}% = {amount} yen.",
  "social-insurance.working.health-care":
    "Health and care insurance = {base} × {rate}% = {amount} yen, of which care is {care} yen.",
  "social-insurance.working.support":
    "Child support = {base} × {rate}% = {amount} yen.",
  "social-insurance.working.pension":
    "Pension = {base} × {rate}% = {amount} yen.",
  "social-insurance.working.employment":
    "Employment insurance = {base} × {rate}% = {amount} yen.",
  "social-insurance.working.total":
    "Total = {total} yen. Pay left before tax = {pay} − {total} = {rest} yen.",
  "social-insurance.visual.caption": "What is withheld",
  "social-insurance.visual.health": "Health insurance",
  "social-insurance.visual.care": "Care insurance",
  "social-insurance.visual.support": "Child support",
  "social-insurance.visual.pension": "Pension",
  "social-insurance.visual.employment": "Employment insurance",
  "social-insurance.visual.health-base": "Standard amount, health",
  "social-insurance.visual.pension-base": "Standard amount, pension",
  "social-insurance.visual.rest": "Left before tax",
  "social-insurance.visual.share": "Share of pay",
  "social-insurance.visual.summary":
    "Out of {pay}, {total} is withheld for social insurance, including {pension} for pension.",
  "social-insurance.visual.note":
    "An estimate with fiscal 2026 rates, as published on 20 December 2026. The employer's share is not included.",
  "social-insurance.visual.description":
    "Bars compare the health, care, child support, pension and employment insurance premiums on one scale.",
  "social-insurance.visual.alternative":
    "Every premium, the standard amounts and the pay left are listed as exact yen amounts beside the bars.",
  "social-insurance.error.invalid-field":
    "Enter pay above zero in whole yen, and rates from 0 to 20% with up to five decimal places.",
  "social-insurance.symbol.total": "your share in total",
  "social-insurance.symbol.health-base": "standard amount for health insurance",
  "social-insurance.symbol.pension-base": "standard amount for pension",
  "social-insurance.symbol.pay": "actual pay or bonus",
  "social-insurance.symbol.health-rate": "your health insurance rate",
  "social-insurance.symbol.care-rate":
    "your care insurance rate, ages 40 to 64",
  "social-insurance.symbol.employment-rate": "your employment insurance rate",
  "lesson.social-insurance.intro.title": "Social insurance withheld from pay",
  "lesson.social-insurance.intro.body":
    "Employees in Japan pay health, pension and employment insurance out of their pay and bonuses. People aged 40 to 64 also pay long-term care insurance, and child and childcare support was added in April 2026. The employer pays half of all of these except employment insurance, where its share is larger.",
  "lesson.social-insurance.method.title": "Standard pay first, then the rates",
  "lesson.social-insurance.method.body":
    "Monthly pay is placed in a grade, and the grade's standard monthly pay is multiplied by each rate. Health insurance has 50 grades up to 1,390,000 yen and pension has 32 up to 650,000 yen. A bonus is cut to whole thousands of yen instead. Employment insurance uses the actual amount. Each premium withheld drops 50 sen or less and rounds up anything more.",
  "lesson.social-insurance.formula":
    "T = H × (h + c) + H × 0.115% + P × 9.15% + W × e",
  "lesson.social-insurance.mistakes.title": "Common mistakes",
  "lesson.social-insurance.mistakes.body":
    "Commuting allowance counts as pay here, even though it is mostly free of income tax. The prefecture is that of the insurer's branch your workplace belongs to, not where you live. A published health insurance rate often covers both shares, so check that you enter only your own.",
  "lesson.social-insurance.limits.title": "Assumptions and limits",
  "lesson.social-insurance.limits.body":
    "An estimate for employees under 70 with one employer. The standard monthly pay is worked out from the pay you enter, while the real one is usually set from April to June pay and used from September. The bonus result assumes no other bonus in the same month or fiscal year, and at most three bonuses a year. Company officers outside employment insurance, the relief for short-time workers from October 2026, exemptions for childcare leave and a society's own extra rules are not covered. Check the exact amount with your employer or insurer.",
  "lesson.social-insurance.faq.q": "Which insurer am I with?",
  "lesson.social-insurance.faq.a":
    "Look at the insurer's name on your eligibility certificate or on Mynaportal. If it is the Japan Health Insurance Association, choose Kyokai Kenpo. Otherwise find your own share of the rates from your insurer and use Other insurer.",
  "lesson.social-insurance.sources.title": "Method and references",
  "lesson.social-insurance.sources.body":
    "All in Japanese. Kyokai Kenpo rates from March 2026: https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/index.html . Premium table: https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf . Pension: https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html . Bonuses: https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html . Child support: https://www.cfa.go.jp/policies/kodomokosodateshienkinseido . Employment insurance, April 2026 to March 2027: https://www.mhlw.go.jp/content/001692566.pdf . Checked on 20 December 2026.",
  "lesson.social-insurance.example.1": "Monthly pay of 300,000 yen in Tokyo",
  "lesson.social-insurance.example.2":
    "Aged 40 to 64 in construction in Osaka, 410,000 yen",
  "lesson.social-insurance.example.3": "A bonus of 500,500 yen",
  "lesson.social-insurance.example.4":
    "A health insurance society with its own rates",
} as const;
