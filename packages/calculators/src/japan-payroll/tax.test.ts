import { describe, expect, test } from "bun:test";
import {
  earnedIncome,
  type Household,
  incomeTax,
  residentTax,
  type TaxInput,
  totalIncome,
} from "./tax";

const alone: Household = {
  spouse: false,
  under16: 0n,
  from16: 0n,
  from19: 0n,
  from23: 0n,
};
const input = (
  pay: bigint,
  insurance = 0n,
  household: Partial<Household> = {},
  other = 0n,
): TaxInput => ({
  pay,
  insurance,
  household: { ...alone, ...household },
  other,
});

describe("employment income", () => {
  test.each([
    // National Tax Agency No.1410, note 2 and the quick table.
    [0n, 0n],
    [740_999n, 0n],
    [741_000n, 1_000n],
    [2_190_999n, 1_450_999n],
    [2_191_000n, 1_451_000n],
    [2_193_000n, 1_453_000n],
    [2_196_000n, 1_456_000n],
    [2_199_999n, 1_456_000n],
    [2_200_000n, 1_460_000n],
    [3_599_999n, 2_437_200n],
    [3_600_000n, 2_440_000n],
    // Agency table for 2026, then the year-end adjustment guide.
    [5_812_500n, 4_209_600n],
    [6_599_999n, 4_836_800n],
    [6_600_000n, 4_840_000n],
    [7_654_321n, 5_788_888n],
    [8_500_000n, 6_550_000n],
    [8_970_000n, 7_020_000n],
    // City examples (Tama, Kagoshima, Hitachinaka, Suwa).
    [5_750_000n, 4_158_400n],
    [4_796_200n, 3_396_800n],
    [5_000_000n, 3_560_000n],
    [2_400_000n, 1_600_000n],
  ])("pay %p gives %p", (pay, expected) => {
    expect(earnedIncome(pay)).toBe(expected);
  });

  test("the adjustment needs a dependent under 23 and pay above 8.5 million", () => {
    const adjustment = (pay: bigint, household: Partial<Household>) =>
      totalIncome(pay, { ...alone, ...household }).adjustment;
    expect(adjustment(8_970_000n, { from19: 1n })).toBe(47_000n);
    expect(adjustment(8_970_000n, { under16: 1n })).toBe(47_000n);
    expect(adjustment(8_970_000n, { from23: 1n, spouse: true })).toBe(0n);
    expect(adjustment(8_500_000n, { from16: 1n })).toBe(0n);
    expect(adjustment(8_500_001n, { from16: 1n })).toBe(1n);
    expect(adjustment(20_000_000n, { from16: 1n })).toBe(150_000n);
  });
});

describe("income tax", () => {
  test("matches the agency's year-end adjustment example", () => {
    // Life 120,000, earthquake 50,000, specified relative 410,000, and the
    // elderly disabled parent 850,000 are outside this calculator.
    const tax = incomeTax(
      input(
        8_970_000n,
        1_386_102n,
        { spouse: true, from16: 1n, from19: 1n },
        1_430_000n,
      ),
    );
    expect(tax.income.net).toBe(6_973_000n);
    expect(tax.deductions.basic).toBe(620_000n);
    expect(tax.deductions.total).toBe(4_826_102n);
    expect(tax.taxable).toBe(2_146_000n);
    expect(tax.base).toBe(117_100n);
    // 117,100 × 1.021 = 119,559.1.
    expect(tax.total).toBe(119_500n);
  });

  test("follows the quick table at every bracket edge", () => {
    // Pay of 30 million leaves 28,050,000 and no basic deduction.
    const base = (taxable: bigint) =>
      incomeTax(input(100_000_000n, 0n, {}, 98_050_000n - taxable)).base;
    expect(base(7_000_000n)).toBe(974_000n);
    // One step into the next bracket adds exactly that bracket's rate.
    for (const [edge, percent] of [
      [1_950_000n, 10n],
      [3_300_000n, 20n],
      [6_950_000n, 23n],
      [9_000_000n, 33n],
      [18_000_000n, 40n],
      [40_000_000n, 45n],
    ] as const)
      expect(base(edge + 1000n) - base(edge)).toBe(percent * 10n);
    expect(base(1_949_000n)).toBe(97_450n);
    expect(base(1_950_000n)).toBe(97_500n);
  });

  test("deductions step with total income", () => {
    const at = (net: bigint) => {
      const { deductions, income } = incomeTax(
        input(net + 1_950_000n, 0n, { spouse: true }),
      );
      expect(income.net).toBe(net);
      return [deductions.basic, deductions.spouse].map(Number);
    };
    expect(at(9_000_000n)).toEqual([620_000, 380_000]);
    expect(at(9_000_001n)).toEqual([620_000, 260_000]);
    expect(at(9_500_001n)).toEqual([620_000, 130_000]);
    expect(at(10_000_001n)).toEqual([620_000, 0]);
    expect(at(23_500_001n)).toEqual([480_000, 0]);
    expect(at(24_000_001n)).toEqual([320_000, 0]);
    expect(at(24_500_001n)).toEqual([160_000, 0]);
    expect(at(25_000_001n)).toEqual([0, 0]);
    // 8,490,000 × 90% − 1,100,000 is above 6,550,000 only past 8,500,000.
    expect(incomeTax(input(8_500_000n)).deductions.basic).toBe(670_000n);
    expect(incomeTax(input(8_500_001n)).deductions.basic).toBe(620_000n);
    // 4,890,000 × 10 ÷ 9: 6,655,555 leaves 4,889,999 and 6,655,557 4,890,001.
    expect(incomeTax(input(6_655_556n)).deductions.basic).toBe(1_040_000n);
    expect(incomeTax(input(6_655_557n)).deductions.basic).toBe(670_000n);
  });

  test("no tax up to 1.78 million yen for a single person", () => {
    expect(incomeTax(input(1_780_999n)).total).toBe(0n);
    // 20,000 × 5% × 1.021 = 1,021.
    expect(incomeTax(input(1_800_000n)).total).toBe(1_000n);
  });
});

describe("resident tax", () => {
  test("matches Tama city's example", () => {
    const tax = residentTax(
      input(
        5_750_000n,
        470_000n,
        { spouse: true, from16: 1n, from19: 1n },
        35_000n,
      ),
    );
    expect(tax.taxable).toBe(2_113_000n);
    expect([tax.cityCredit, tax.prefectureCredit]).toEqual([6_510n, 4_340n]);
    // 123,200 and 81,100 with the per-capita levy; the page omits forest tax.
    expect([tax.city, tax.prefecture]).toEqual([120_200n, 80_100n]);
    expect(tax.total - tax.forest).toBe(204_300n);
  });

  test("matches Kagoshima city's example without its 500 yen prefecture levy", () => {
    // Life 70,000, spouse special 260,000, medical 37,000.
    const tax = residentTax(
      input(4_796_200n, 719_430n, { under16: 1n, from16: 1n }, 367_000n),
    );
    expect(tax.taxable).toBe(1_550_000n);
    expect(tax.total).toBe(155_500n - 500n);
  });

  test("matches Hitachinaka city's example without its 1,000 yen prefecture levy", () => {
    // Life 35,000, earthquake 25,000, spouse special 310,000.
    const tax = residentTax(
      input(5_000_000n, 600_000n, { under16: 1n, from16: 1n }, 370_000n),
    );
    expect(tax.taxable).toBe(1_830_000n);
    expect(tax.total).toBe(184_000n - 1_000n);
  });

  test("matches Suwa city's credit examples", () => {
    const credit = (value: TaxInput) => {
      const tax = residentTax(value);
      return [tax.taxable, tax.cityCredit, tax.prefectureCredit].map(Number);
    };
    expect(
      credit(input(2_400_000n, 200_000n, { spouse: true, from16: 1n })),
    ).toEqual([310_000, 4_500, 3_000]);
    expect(credit(input(5_000_000n, 400_000n, { spouse: true }))).toEqual([
      2_400_000, 1_500, 1_000,
    ]);
  });

  test("exemption lines follow the ministry's pay figures", () => {
    const status = (pay: bigint, household: Partial<Household> = {}) =>
      residentTax(input(pay, 0n, household)).status;
    // Single 1.19 million; couple 1.86 million; with one child 2.214 million.
    expect(status(1_190_000n)).toBe("exempt");
    expect(status(1_190_001n)).toBe("taxed");
    expect(status(1_860_000n, { spouse: true })).toBe("flat");
    expect(status(1_860_001n, { spouse: true })).toBe("taxed");
    expect(status(2_215_999n, { spouse: true, under16: 1n })).toBe("flat");
    expect(status(2_216_000n, { spouse: true, under16: 1n })).toBe("taxed");
    // Couple: 350,000 × 2 + 310,000 = 1,010,000 of income.
    expect(status(1_750_000n, { spouse: true })).toBe("exempt");
    expect(status(1_750_001n, { spouse: true })).toBe("flat");
    expect(residentTax(input(1_750_001n, 0n, { spouse: true })).total).toBe(
      5_000n,
    );
  });

  test("tax never takes income below the exemption line", () => {
    // Income 1,121,000; levies 18,660 + 12,440 = 31,100 leave 1,089,900, so
    // 30,100 comes off and 1,000 stays, split 18,660 to 12,440.
    const tax = residentTax(input(1_861_000n, 0n, { spouse: true }));
    expect(tax.relief).toBe(30_100n);
    expect([tax.city, tax.prefecture]).toEqual([600n, 400n]);
    expect(tax.total).toBe(6_000n);
    for (let pay = 1_860_001n; pay < 1_960_000n; pay += 777n) {
      const { income, city, prefecture } = residentTax(
        input(pay, 0n, { spouse: true }),
      );
      expect(income.net - city - prefecture >= 1_120_000n).toBe(true);
    }
  });

  test("no credit and no basic deduction above 25 million of income", () => {
    const tax = residentTax(input(26_950_001n));
    expect(tax.deductions.total).toBe(0n);
    expect(tax.cityCredit + tax.prefectureCredit).toBe(0n);
    expect(residentTax(input(26_950_000n)).cityCredit).toBe(1_500n);
  });
});

test("more pay never lowers income, and taxes stay whole and nonnegative", () => {
  let last = 0n;
  for (let pay = 0n; pay < 30_000_000n; pay += 12_347n) {
    const value = input(pay, pay / 7n, { spouse: true, from19: 1n });
    const a = incomeTax(value);
    const b = residentTax(value);
    expect(a.income.earned >= last).toBe(true);
    last = a.income.earned;
    for (const total of [a.total, b.city, b.prefecture, b.total])
      expect(total >= 0n && total % 100n === 0n).toBe(true);
  }
});
