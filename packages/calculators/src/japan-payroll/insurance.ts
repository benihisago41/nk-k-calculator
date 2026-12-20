/** The employee's share of Japanese social insurance, in whole yen. */
import {
  type Business,
  careInsurance,
  childSupport,
  employmentInsurance,
  healthBonusYearlyCap,
  healthInsurance,
  type Prefecture,
  pensionInsurance,
  RATE_SCALE,
  standardPayGrades,
} from "./rates";

/** Own-share rates are whole numbers of 1/10,000,000, so 492500 is 4.925%. */
export const SHARE_SCALE = 10_000_000n;

/** Health and care rates as the employee pays them, on the share scale. */
export type HealthShare = Readonly<{ health: bigint; care: bigint }>;

/** Employer and employee each pay half of a published rate. */
const halfShare = (rate: bigint) => (rate * SHARE_SCALE) / RATE_SCALE / 2n;

export function kyokaiShare(
  prefecture: Prefecture,
  withCare: boolean,
): HealthShare {
  return {
    health: halfShare(healthInsurance.rates[prefecture]),
    care: withCare ? halfShare(careInsurance.rate) : 0n,
  };
}

export const supportShare = halfShare(childSupport.rate);
export const pensionShare = halfShare(pensionInsurance.rate);
export const employmentShare = (business: Business) =>
  (employmentInsurance.rates[business] * SHARE_SCALE) / RATE_SCALE;

/** Amounts withheld from pay: 50 sen or less is dropped, more is rounded up. */
export function withheld(base: bigint, share: bigint): bigint {
  const product = base * share;
  const whole = product / SHARE_SCALE;
  return (product % SHARE_SCALE) * 2n > SHARE_SCALE ? whole + 1n : whole;
}

const least = (a: bigint, b: bigint) => (a < b ? a : b);
const most = (a: bigint, b: bigint) => (a > b ? a : b);

/** Standard monthly pay for health insurance and for pension. */
export function standardPay(pay: bigint): { health: bigint; pension: bigint } {
  let health = 0n;
  for (const [standard, lowest] of standardPayGrades)
    if (pay >= BigInt(lowest) * 1000n) health = BigInt(standard) * 1000n;
  return {
    health,
    pension: least(
      most(health, pensionInsurance.lowestStandard),
      pensionInsurance.highestStandard,
    ),
  };
}

/**
 * Standard bonus for one payment. The health cap covers the fiscal year, so
 * pass the standard health bonuses already counted in it.
 */
export function standardBonus(
  bonus: bigint,
  counted = 0n,
): {
  health: bigint;
  pension: bigint;
} {
  const base = bonus - (bonus % 1000n);
  return {
    health: least(base, healthBonusYearlyCap - counted),
    pension: least(base, pensionInsurance.bonusCap),
  };
}

export type InsuranceBreakdown = Readonly<{
  /** Standard pay or bonus the rates are applied to. */
  base: { health: bigint; pension: bigint };
  health: bigint;
  /** The rest of the jointly rounded health and care premium. */
  care: bigint;
  support: bigint;
  pension: bigint;
  employment: bigint;
  total: bigint;
}>;

export function insurance(
  pay: bigint,
  base: { health: bigint; pension: bigint },
  share: HealthShare,
  business: Business,
): InsuranceBreakdown {
  // The premium table rounds health and care as one amount, so the care line
  // is what that amount adds to health alone.
  const joint = withheld(base.health, share.health + share.care);
  const health = withheld(base.health, share.health);
  const support = withheld(base.health, supportShare);
  const pension = withheld(base.pension, pensionShare);
  const employment = withheld(pay, employmentShare(business));
  return {
    base,
    health,
    care: joint - health,
    support,
    pension,
    employment,
    total: joint + support + pension + employment,
  };
}
