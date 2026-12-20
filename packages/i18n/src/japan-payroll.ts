/** Yen formats shared by the Japanese payroll calculators' topic messages. */
const japanMoney = {
  "unit.yen": "yen (¥)",
  "finance.money": "¥{amount}",
  "finance.money.negative": "\u2212¥{amount}",
  "finance.percent": "{value}%",
} as const;

/** Family inputs of the tax calculators. */
export const japanHousehold = {
  ...japanMoney,
  "japan-payroll.unit.people": "people",
  "japan-payroll.field.spouse": "Dependent spouse under 70",
  "japan-payroll.spouse.without": "No",
  "japan-payroll.spouse.with": "Yes, with income of 620,000 yen or less",
  "japan-payroll.field.under16": "Dependents aged 0 to 15",
  "japan-payroll.field.from16": "Dependents aged 16 to 18",
  "japan-payroll.field.from19": "Dependents aged 19 to 22",
  "japan-payroll.field.from23": "Dependents aged 23 to 69",
} as const;

/** Inputs and first working steps of the income tax and resident tax topics. */
export const japanTax = {
  ...japanHousehold,
  "japan-payroll.field.yearly": "Yearly pay before deductions, with bonuses",
  "japan-payroll.field.insurance": "Social insurance paid in the year",
  "japan-payroll.field.other": "Other deductions from income, in total",
  "japan-payroll.working.earned":
    "Employment income = {pay} − employment deduction {deduction} = {earned} yen.",
  "japan-payroll.working.adjustment":
    "Less the adjustment for dependents under 23: {earned} − {adjustment} = {net} yen.",
  "japan-payroll.working.deductions":
    "Deductions = social insurance {insurance} + basic {basic} + spouse {spouse} + dependents {dependents} + other {other} = {total} yen.",
  "japan-payroll.working.taxable":
    "Taxable income = {net} − {total}, cut to whole thousands and never below 0 = {taxable} yen.",
} as const;

/** Social insurance inputs. */
export const japanPayroll = {
  ...japanMoney,
  "unit.percent": "percent (%)",
  "japan-payroll.field.prefecture": "Prefecture of your insurer's branch",
  "japan-payroll.field.age": "Age",
  "japan-payroll.field.business": "Type of business",
  "japan-payroll.field.healthRate": "Your health insurance rate",
  "japan-payroll.field.careRate": "Your care insurance rate, 0 if none",
  "japan-payroll.age.under-40": "39 or younger",
  "japan-payroll.age.from-40-to-64": "40 to 64",
  "japan-payroll.age.from-65-to-69": "65 to 69",
  "japan-payroll.business.general": "General",
  "japan-payroll.business.agriculture":
    "Agriculture, forestry, fishing or sake brewing",
  "japan-payroll.business.construction": "Construction",
  "japan-payroll.prefecture.hokkaido": "Hokkaido",
  "japan-payroll.prefecture.aomori": "Aomori",
  "japan-payroll.prefecture.iwate": "Iwate",
  "japan-payroll.prefecture.miyagi": "Miyagi",
  "japan-payroll.prefecture.akita": "Akita",
  "japan-payroll.prefecture.yamagata": "Yamagata",
  "japan-payroll.prefecture.fukushima": "Fukushima",
  "japan-payroll.prefecture.ibaraki": "Ibaraki",
  "japan-payroll.prefecture.tochigi": "Tochigi",
  "japan-payroll.prefecture.gunma": "Gunma",
  "japan-payroll.prefecture.saitama": "Saitama",
  "japan-payroll.prefecture.chiba": "Chiba",
  "japan-payroll.prefecture.tokyo": "Tokyo",
  "japan-payroll.prefecture.kanagawa": "Kanagawa",
  "japan-payroll.prefecture.niigata": "Niigata",
  "japan-payroll.prefecture.toyama": "Toyama",
  "japan-payroll.prefecture.ishikawa": "Ishikawa",
  "japan-payroll.prefecture.fukui": "Fukui",
  "japan-payroll.prefecture.yamanashi": "Yamanashi",
  "japan-payroll.prefecture.nagano": "Nagano",
  "japan-payroll.prefecture.gifu": "Gifu",
  "japan-payroll.prefecture.shizuoka": "Shizuoka",
  "japan-payroll.prefecture.aichi": "Aichi",
  "japan-payroll.prefecture.mie": "Mie",
  "japan-payroll.prefecture.shiga": "Shiga",
  "japan-payroll.prefecture.kyoto": "Kyoto",
  "japan-payroll.prefecture.osaka": "Osaka",
  "japan-payroll.prefecture.hyogo": "Hyogo",
  "japan-payroll.prefecture.nara": "Nara",
  "japan-payroll.prefecture.wakayama": "Wakayama",
  "japan-payroll.prefecture.tottori": "Tottori",
  "japan-payroll.prefecture.shimane": "Shimane",
  "japan-payroll.prefecture.okayama": "Okayama",
  "japan-payroll.prefecture.hiroshima": "Hiroshima",
  "japan-payroll.prefecture.yamaguchi": "Yamaguchi",
  "japan-payroll.prefecture.tokushima": "Tokushima",
  "japan-payroll.prefecture.kagawa": "Kagawa",
  "japan-payroll.prefecture.ehime": "Ehime",
  "japan-payroll.prefecture.kochi": "Kochi",
  "japan-payroll.prefecture.fukuoka": "Fukuoka",
  "japan-payroll.prefecture.saga": "Saga",
  "japan-payroll.prefecture.nagasaki": "Nagasaki",
  "japan-payroll.prefecture.kumamoto": "Kumamoto",
  "japan-payroll.prefecture.oita": "Oita",
  "japan-payroll.prefecture.miyazaki": "Miyazaki",
  "japan-payroll.prefecture.kagoshima": "Kagoshima",
  "japan-payroll.prefecture.okinawa": "Okinawa",
} as const;
