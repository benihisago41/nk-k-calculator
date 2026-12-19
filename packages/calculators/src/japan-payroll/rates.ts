/**
 * Yearly figures for Japanese payroll calculators, and nothing else. Update the
 * values, the period and the source together; docs/japanese-edition.md lists
 * when each one changes. All sources were checked on 20 December 2026.
 */
type Period = Readonly<{
  /** First day the figures apply, ISO date. */
  appliesFrom: string;
  /** Last day they apply, or null while no end has been announced. */
  appliesTo: string | null;
  source: string;
}>;

/** Rates are whole numbers of 1/100,000, so 9850 is 9.85%. */
export const RATE_SCALE = 100_000n;

/** Health insurance (Kyokai Kenpo) by prefecture, employer and employee together. */
export const healthInsurance = {
  appliesFrom: "2026-03-01",
  appliesTo: null,
  source:
    "https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/index.html",
  rates: {
    hokkaido: 10280n,
    aomori: 9850n,
    iwate: 9510n,
    miyagi: 10100n,
    akita: 10010n,
    yamagata: 9750n,
    fukushima: 9500n,
    ibaraki: 9520n,
    tochigi: 9820n,
    gunma: 9680n,
    saitama: 9670n,
    chiba: 9730n,
    tokyo: 9850n,
    kanagawa: 9920n,
    niigata: 9210n,
    toyama: 9590n,
    ishikawa: 9700n,
    fukui: 9710n,
    yamanashi: 9550n,
    nagano: 9630n,
    gifu: 9800n,
    shizuoka: 9610n,
    aichi: 9930n,
    mie: 9770n,
    shiga: 9880n,
    kyoto: 9890n,
    osaka: 10130n,
    hyogo: 10120n,
    nara: 9910n,
    wakayama: 10060n,
    tottori: 9860n,
    shimane: 9940n,
    okayama: 10050n,
    hiroshima: 9780n,
    yamaguchi: 10150n,
    tokushima: 10240n,
    kagawa: 10020n,
    ehime: 9980n,
    kochi: 10050n,
    fukuoka: 10110n,
    saga: 10550n,
    nagasaki: 10060n,
    kumamoto: 10080n,
    oita: 10080n,
    miyazaki: 9770n,
    kagoshima: 10130n,
    okinawa: 9440n,
  },
} as const satisfies Period & { rates: Readonly<Record<string, bigint>> };

export type Prefecture = keyof typeof healthInsurance.rates;
export const prefectures = Object.keys(healthInsurance.rates) as Prefecture[];

/** Long-term care insurance, withheld from pay between ages 40 and 64. */
export const careInsurance = {
  appliesFrom: "2026-03-01",
  appliesTo: null,
  source: healthInsurance.source,
  rate: 1620n,
} as const satisfies Period & { rate: bigint };

/** Child and childcare support, one national rate for employee insurers. */
export const childSupport = {
  appliesFrom: "2026-04-01",
  appliesTo: null,
  source: "https://www.cfa.go.jp/policies/kodomokosodateshienkinseido",
  rate: 230n,
} as const satisfies Period & { rate: bigint };

/**
 * Employees' pension insurance. The rate has been fixed since September 2017;
 * the 650,000 yen top standard dates from September 2020:
 * https://www.nenkin.go.jp/oshirase/taisetu/2020/202009/20200901.html
 */
export const pensionInsurance = {
  appliesFrom: "2020-09-01",
  /** The top monthly standard rises to 680,000 yen in September 2027. */
  appliesTo: "2027-08-31",
  source:
    "https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html",
  rate: 18300n,
  lowestStandard: 88_000n,
  highestStandard: 650_000n,
  /** Cap on one bonus payment. */
  bonusCap: 1_500_000n,
} as const satisfies Period & Record<string, unknown>;

/** Cap on health insurance bonuses, added up from April to the next March. */
export const healthBonusYearlyCap = 5_730_000n;

/** Employment insurance, the employee's own share (not halved again). */
export const employmentInsurance = {
  appliesFrom: "2026-04-01",
  appliesTo: "2027-03-31",
  source: "https://www.mhlw.go.jp/content/001692566.pdf",
  rates: {
    general: 500n,
    agriculture: 600n,
    construction: 600n,
  },
} as const satisfies Period & { rates: Readonly<Record<string, bigint>> };

export type Business = keyof typeof employmentInsurance.rates;
export const businesses = Object.keys(employmentInsurance.rates) as Business[];

/**
 * The 50 health insurance grades as [standard monthly pay, lowest actual pay],
 * in thousands of yen. Pension uses the same table between its own two ends.
 * https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf
 */
export const standardPayGrades: readonly (readonly [number, number])[] = [
  [58, 0],
  [68, 63],
  [78, 73],
  [88, 83],
  [98, 93],
  [104, 101],
  [110, 107],
  [118, 114],
  [126, 122],
  [134, 130],
  [142, 138],
  [150, 146],
  [160, 155],
  [170, 165],
  [180, 175],
  [190, 185],
  [200, 195],
  [220, 210],
  [240, 230],
  [260, 250],
  [280, 270],
  [300, 290],
  [320, 310],
  [340, 330],
  [360, 350],
  [380, 370],
  [410, 395],
  [440, 425],
  [470, 455],
  [500, 485],
  [530, 515],
  [560, 545],
  [590, 575],
  [620, 605],
  [650, 635],
  [680, 665],
  [710, 695],
  [750, 730],
  [790, 770],
  [830, 810],
  [880, 855],
  [930, 905],
  [980, 955],
  [1030, 1005],
  [1090, 1055],
  [1150, 1115],
  [1210, 1175],
  [1270, 1235],
  [1330, 1295],
  [1390, 1355],
];
