/**
 * Yearly income tax and resident tax figures, and nothing else. Update the
 * values, the period and the source together, as in rates.ts. All sources were
 * checked on 20 December 2026; the ruling parties' outline for fiscal 2027
 * (18 December 2026) changes none of the figures used here:
 * https://storage.jimin.jp/pdf/news/policy/214884_1.pdf
 *
 * A step applies up to and including `upTo`; null means no upper end.
 */
type Step<Value> = readonly [upTo: bigint | null, value: Value];

/** Earned income after the employment income deduction. */
export const employmentIncome = {
  appliesFrom: "2026-01-01",
  /** The minimum deduction falls to 690,000 yen from 2028. */
  appliesTo: "2027-12-31",
  source: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm",
  minimumDeduction: 740_000n,
  /** Pay below this leaves no income. */
  noIncomeBelow: 741_000n,
  /** Fixed incomes that join the minimum deduction to the 30% band. */
  fixed: [
    { from: 2_191_000n, below: 2_193_000n, income: 1_451_000n },
    { from: 2_193_000n, below: 2_196_000n, income: 1_453_000n },
    { from: 2_196_000n, below: 2_200_000n, income: 1_456_000n },
  ],
  /** Pay × keep% − less, for pay below the end of the band. */
  bands: [
    { below: 3_600_000n, keep: 70n, less: 80_000n },
    { below: 6_600_000n, keep: 80n, less: 440_000n },
    { below: 8_500_000n, keep: 90n, less: 1_100_000n },
  ],
  /** Below this the table first drops pay to a multiple of 4,000 yen. */
  tableBelow: 6_600_000n,
  highestDeduction: 1_950_000n,
} as const;

/** Extra deduction for high pay with a dependent under 23. */
export const incomeAdjustment = {
  source: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm",
  above: 8_500_000n,
  payCap: 10_000_000n,
  percent: 10n,
} as const;

export const incomeTaxRates = {
  appliesFrom: "2026-01-01",
  /** The basic deduction changes from 2028. */
  appliesTo: "2027-12-31",
  source: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm",
  /** https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm */
  basic: [
    [4_890_000n, 1_040_000n],
    [6_550_000n, 670_000n],
    [23_500_000n, 620_000n],
    [24_000_000n, 480_000n],
    [24_500_000n, 320_000n],
    [25_000_000n, 160_000n],
    [null, 0n],
  ] as readonly Step<bigint>[],
  /** https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm */
  spouse: [
    [9_000_000n, 380_000n],
    [9_500_000n, 260_000n],
    [10_000_000n, 130_000n],
    [null, 0n],
  ] as readonly Step<bigint>[],
  /** https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm */
  dependent: 380_000n,
  dependentFrom19: 630_000n,
  brackets: [
    [1_949_999n, { percent: 5n, less: 0n }],
    [3_299_999n, { percent: 10n, less: 97_500n }],
    [6_949_999n, { percent: 20n, less: 427_500n }],
    [8_999_999n, { percent: 23n, less: 636_000n }],
    [17_999_999n, { percent: 33n, less: 1_536_000n }],
    [39_999_999n, { percent: 40n, less: 2_796_000n }],
    [null, { percent: 45n, less: 4_796_000n }],
  ] as readonly Step<Readonly<{ percent: bigint; less: bigint }>>[],
  /**
   * Income tax with the surtaxes on top, in 1/1,000. Reconstruction 2.1% in
   * 2026; reconstruction 1.1% and defence 1% from 2027, so the sum is the same:
   * https://www.nta.go.jp/publication/pamph/gensen/2026kaisei.pdf
   */
  withSurtax: 1021n,
} as const;

export const residentTaxRates = {
  /** Fiscal 2027, charged on 2026 income. */
  appliesFrom: "2027-04-01",
  appliesTo: "2028-03-31",
  source:
    "https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html",
  cityPercent: 6n,
  prefecturePercent: 4n,
  /** Per-capita levy: 3,000 yen to the city and 1,000 yen to the prefecture. */
  perCapita: 4_000n,
  forest: 1_000n,
  /** https://www.city.kita.lg.jp/living/tax/1001899/1001911/1001915.html */
  basic: [
    [24_000_000n, 430_000n],
    [24_500_000n, 290_000n],
    [25_000_000n, 150_000n],
    [null, 0n],
  ] as readonly Step<bigint>[],
  spouse: [
    [9_000_000n, 330_000n],
    [9_500_000n, 220_000n],
    [10_000_000n, 110_000n],
    [null, 0n],
  ] as readonly Step<bigint>[],
  dependent: 330_000n,
  dependentFrom19: 450_000n,
  /**
   * No tax up to perPerson × people + base, plus an extra amount with family.
   * The per-capita line is that of the 23 wards; it is lower in some places:
   * https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju
   */
  exempt: {
    perPerson: 350_000n,
    base: 100_000n,
    familyPerCapita: 210_000n,
    familyIncomeLevy: 320_000n,
  },
  /**
   * Credit for the gap between the two taxes' personal deductions:
   * https://www.city.hirakawa.lg.jp/kurashi/zeikin/kojin/zeiritsukoujyo.html
   */
  credit: {
    cityPercent: 3n,
    prefecturePercent: 2n,
    incomeCap: 25_000_000n,
    taxableLine: 2_000_000n,
    leastGap: 50_000n,
    basicGap: 50_000n,
    spouseGap: [
      [9_000_000n, 50_000n],
      [9_500_000n, 40_000n],
      [10_000_000n, 20_000n],
      [null, 0n],
    ] as readonly Step<bigint>[],
    dependentGap: 50_000n,
    dependentFrom19Gap: 180_000n,
  },
} as const;

/** The value of the first step that reaches the amount. */
export function stepFor<Value>(
  steps: readonly Step<Value>[],
  amount: bigint,
): Value {
  for (const [upTo, value] of steps)
    if (upTo === null || amount <= upTo) return value;
  throw new Error("The last step must be open-ended");
}
