/** Japanese income tax and resident tax on employment income, in whole yen. */
import {
  employmentIncome,
  incomeAdjustment,
  incomeTaxRates,
  residentTaxRates,
  stepFor,
} from "./tax-rates";

export type Household = Readonly<{
  /** A spouse under 70 with little or no income of their own. */
  spouse: boolean;
  /** Dependents by age on 31 December. */
  under16: bigint;
  from16: bigint;
  from19: bigint;
  from23: bigint;
}>;

export type TaxInput = Readonly<{
  pay: bigint;
  /** Social insurance premiums paid in the year, deducted in full. */
  insurance: bigint;
  household: Household;
  /** Any other deductions from income, added up. */
  other: bigint;
}>;

const least = (a: bigint, b: bigint) => (a < b ? a : b);
const most = (a: bigint, b: bigint) => (a > b ? a : b);
const down = (value: bigint, unit: bigint) => value - (value % unit);

/** Pay less the employment income deduction. */
export function earnedIncome(pay: bigint): bigint {
  const r = employmentIncome;
  if (pay < r.noIncomeBelow) return 0n;
  for (const fixed of r.fixed)
    if (pay >= fixed.from && pay < fixed.below) return fixed.income;
  if (pay < r.fixed[0].from) return pay - r.minimumDeduction;
  const base = pay < r.tableBelow ? down(pay, 4000n) : pay;
  for (const band of r.bands)
    if (pay < band.below) return (base * band.keep) / 100n - band.less;
  return pay - r.highestDeduction;
}

/** Total income: earned income after the adjustment for children. */
export function totalIncome(
  pay: bigint,
  household: Household,
): { earned: bigint; adjustment: bigint; net: bigint } {
  const earned = earnedIncome(pay);
  const r = incomeAdjustment;
  const eligible =
    household.under16 + household.from16 + household.from19 > 0n &&
    pay > r.above;
  const adjustment = eligible
    ? ((least(pay, r.payCap) - r.above) * r.percent + 99n) / 100n
    : 0n;
  return { earned, adjustment, net: earned - adjustment };
}

type Deductions = Readonly<{
  basic: bigint;
  spouse: bigint;
  dependents: bigint;
  total: bigint;
}>;

function deductions(
  input: TaxInput,
  net: bigint,
  r: typeof incomeTaxRates | typeof residentTaxRates,
): Deductions {
  const { household } = input;
  const basic = stepFor(r.basic, net);
  const spouse = household.spouse ? stepFor(r.spouse, net) : 0n;
  const dependents =
    (household.from16 + household.from23) * r.dependent +
    household.from19 * r.dependentFrom19;
  return {
    basic,
    spouse,
    dependents,
    total: input.insurance + basic + spouse + dependents + input.other,
  };
}

export function incomeTax(input: TaxInput) {
  const income = totalIncome(input.pay, input.household);
  const deducted = deductions(input, income.net, incomeTaxRates);
  const taxable = down(most(income.net - deducted.total, 0n), 1000n);
  const bracket = stepFor(incomeTaxRates.brackets, taxable);
  const base = (taxable * bracket.percent) / 100n - bracket.less;
  return {
    income,
    deductions: deducted,
    taxable,
    bracket,
    /** Income tax before the surtaxes. */
    base,
    total: down((base * incomeTaxRates.withSurtax) / 1000n, 100n),
  };
}

/** The gap between the two taxes' personal deductions that the credit covers. */
function creditBase(household: Household, net: bigint, taxable: bigint) {
  const r = residentTaxRates.credit;
  if (net > r.incomeCap) return 0n;
  const gap =
    r.basicGap +
    (household.spouse ? stepFor(r.spouseGap, net) : 0n) +
    (household.from16 + household.from23) * r.dependentGap +
    household.from19 * r.dependentFrom19Gap;
  return taxable <= r.taxableLine
    ? least(gap, taxable)
    : most(gap - (taxable - r.taxableLine), r.leastGap);
}

export function residentTax(input: TaxInput) {
  const r = residentTaxRates;
  const { household } = input;
  const income = totalIncome(input.pay, household);
  const { net } = income;
  const family =
    (household.spouse ? 1n : 0n) +
    household.under16 +
    household.from16 +
    household.from19 +
    household.from23;
  const shared = r.exempt.perPerson * (family + 1n) + r.exempt.base;
  /** At or below these incomes the per-capita or the income levy is not charged. */
  const perCapitaLine = shared + (family > 0n ? r.exempt.familyPerCapita : 0n);
  const incomeLevyLine =
    shared + (family > 0n ? r.exempt.familyIncomeLevy : 0n);

  const deducted = deductions(input, net, r);
  const taxable =
    net <= incomeLevyLine ? 0n : down(most(net - deducted.total, 0n), 1000n);
  const credited = creditBase(household, net, taxable);
  const cityCredit = (credited * r.credit.cityPercent) / 100n;
  const prefectureCredit = (credited * r.credit.prefecturePercent) / 100n;
  const cityLevy = (taxable * r.cityPercent) / 100n - cityCredit;
  const prefectureLevy =
    (taxable * r.prefecturePercent) / 100n - prefectureCredit;

  // Local Tax Act, supplementary article 3-3: tax may not push income below the
  // exemption line. The excess comes off both levies in proportion to them.
  const levies = cityLevy + prefectureLevy;
  const relief = levies > 0n ? most(incomeLevyLine - (net - levies), 0n) : 0n;
  const afterRelief = (levy: bigint) =>
    levies > 0n ? down((levy * (levies - relief)) / levies, 100n) : 0n;
  const city = afterRelief(cityLevy);
  const prefecture = afterRelief(prefectureLevy);

  const exempt = net <= perCapitaLine;
  const perCapita = exempt ? 0n : r.perCapita;
  const forest = exempt ? 0n : r.forest;
  return {
    income,
    deductions: deducted,
    /** "flat" means only the per-capita levy and the forest tax are charged. */
    status: exempt ? "exempt" : net <= incomeLevyLine ? "flat" : "taxed",
    perCapitaLine,
    incomeLevyLine,
    taxable,
    cityCredit,
    prefectureCredit,
    relief,
    city,
    prefecture,
    perCapita,
    forest,
    total: city + prefecture + perCapita + forest,
  } as const;
}
