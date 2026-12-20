import { expect, test } from "bun:test";
import {
  employmentShare,
  insurance,
  kyokaiShare,
  pensionShare,
  SHARE_SCALE,
  standardBonus,
  standardPay,
  supportShare,
  withheld,
} from "./insurance";
import { prefectures, standardPayGrades } from "./rates";

// Printed half shares, in yen, from the Tokyo table for March 2026 onwards:
// https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf
test.each([
  [200_000n, 9850, 11470, 230, 18300],
  [300_000n, 14775, 17205, 345, 27450],
  [410_000n, 20192.5, 23513.5, 471.5, 37515],
  [650_000n, 32012.5, 37277.5, 747.5, 59475],
])("the Tokyo premium table at %s yen", (base, health, joint, support, pension) => {
  const exact = (share: bigint) => Number(base * share) / Number(SHARE_SCALE);
  const plain = kyokaiShare("tokyo", false);
  const care = kyokaiShare("tokyo", true);
  expect(exact(plain.health + plain.care)).toBe(health);
  expect(exact(care.health + care.care)).toBe(joint);
  expect(exact(supportShare)).toBe(support);
  expect(exact(pensionShare)).toBe(pension);
});

test("the top health grade matches the Tokyo premium table", () => {
  const { health, pension } = standardPay(2_000_000n);
  expect([health, pension]).toEqual([1_390_000n, 650_000n]);
  // 68,457.5 and 79,716.5 yen before settling; 50 sen is dropped.
  expect(withheld(health, kyokaiShare("tokyo", false).health)).toBe(68_457n);
  const care = kyokaiShare("tokyo", true);
  expect(withheld(health, care.health + care.care)).toBe(79_716n);
  expect(withheld(health, supportShare)).toBe(1_598n);
});

test("there are 50 grades, each starting exactly at its lowest pay", () => {
  expect(standardPayGrades).toHaveLength(50);
  standardPayGrades.forEach(([standard, lowest], index) => {
    const start = BigInt(lowest) * 1000n;
    expect(standardPay(start).health).toBe(BigInt(standard) * 1000n);
    const before = standardPayGrades[index - 1];
    if (!before) return;
    expect(standard).toBeGreaterThan(before[0]);
    expect(lowest).toBeGreaterThan(before[0]);
    expect(lowest).toBeLessThanOrEqual(standard);
    expect(standardPay(start - 1n).health).toBe(BigInt(before[0]) * 1000n);
  });
});

test("pension standard pay stays between 88,000 and 650,000 yen", () => {
  expect(standardPay(50_000n)).toEqual({ health: 58_000n, pension: 88_000n });
  expect(standardPay(92_999n).pension).toBe(88_000n);
  expect(standardPay(93_000n).pension).toBe(98_000n);
  expect(standardPay(634_999n).pension).toBe(620_000n);
  expect(standardPay(635_000n).pension).toBe(650_000n);
  expect(standardPay(665_000n)).toEqual({
    health: 680_000n,
    pension: 650_000n,
  });
});

test("50 sen is dropped and anything above it is rounded up", () => {
  // Ministry of Health, Labour and Welfare example: 1,279.7 becomes 1,280.
  expect(withheld(255_940n, employmentShare("general"))).toBe(1_280n);
  expect(withheld(100_100n, employmentShare("general"))).toBe(500n);
  expect(withheld(100_101n, employmentShare("general"))).toBe(501n);
  expect(withheld(0n, employmentShare("general"))).toBe(0n);
});

test("bonuses drop the part below 1,000 yen and stop at each cap", () => {
  expect(standardBonus(500_999n)).toEqual({
    health: 500_000n,
    pension: 500_000n,
  });
  expect(standardBonus(1_501_000n)).toEqual({
    health: 1_501_000n,
    pension: 1_500_000n,
  });
  expect(standardBonus(6_000_000n)).toEqual({
    health: 5_730_000n,
    pension: 1_500_000n,
  });
});

test("the parts add up in every prefecture, with and without care", () => {
  expect(prefectures).toHaveLength(47);
  for (const prefecture of prefectures)
    for (const withCare of [false, true])
      for (const pay of [58_000n, 301_234n, 415_000n, 1_400_000n]) {
        const r = insurance(
          pay,
          standardPay(pay),
          kyokaiShare(prefecture, withCare),
          "general",
        );
        expect(r.health + r.care + r.support + r.pension + r.employment).toBe(
          r.total,
        );
        expect(r.care > 0n).toBe(withCare);
      }
});
