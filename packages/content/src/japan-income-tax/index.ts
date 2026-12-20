import type { Lesson } from "../schema";

const example = (
  id: string,
  inputs: Readonly<Record<string, string>>,
  expected: string,
) =>
  ({
    id: `example-${id}`,
    kind: "example",
    titleKey: `lesson.japan-income-tax.example.${id}`,
    operation: "income-tax-year",
    inputs: {
      spouse: "without",
      under16: "0",
      from16: "0",
      from19: "0",
      from23: "0",
      other: "0",
      ...inputs,
    },
    expected,
    workingKey: "japan-income-tax.working.total",
  }) as const;

export const lesson: Lesson = {
  calculatorId: "japan-income-tax",
  blocks: [
    {
      id: "intro",
      kind: "prose",
      titleKey: "lesson.japan-income-tax.intro.title",
      bodyKey: "lesson.japan-income-tax.intro.body",
    },
    {
      id: "method",
      kind: "prose",
      titleKey: "lesson.japan-income-tax.method.title",
      bodyKey: "lesson.japan-income-tax.method.body",
    },
    {
      id: "formula",
      kind: "formula",
      bodyKey: "lesson.japan-income-tax.formula",
      variables: [
        { symbol: "T", nameKey: "japan-income-tax.symbol.tax" },
        { symbol: "I", nameKey: "japan-income-tax.symbol.income" },
        { symbol: "D", nameKey: "japan-income-tax.symbol.deductions" },
        { symbol: "r", nameKey: "japan-income-tax.symbol.rate" },
        { symbol: "k", nameKey: "japan-income-tax.symbol.less" },
      ],
    },
    // 3,560,000 − 1,740,000 = 1,820,000; 91,000 × 1.021 = 92,911.
    example("1", { pay: "5000000", insurance: "700000" }, "92900"),
    // 3,560,000 − 2,500,000 = 1,060,000; 53,000 × 1.021 = 54,113.
    example(
      "2",
      { pay: "5000000", insurance: "700000", spouse: "with", from16: "1" },
      "54100",
    ),
    // 7,900,000 − 2,550,000 = 5,350,000; 642,500 × 1.021 = 655,992.5.
    example(
      "3",
      { pay: "10000000", insurance: "1300000", from19: "1" },
      "655900",
    ),
    // 1,040,000 − 1,040,000 = 0.
    example("4", { pay: "1780000", insurance: "0" }, "0"),
    {
      id: "visual",
      kind: "visual",
      visualKey: "japan-income-tax.visual.description",
      alternativeKey: "japan-income-tax.visual.alternative",
    },
    {
      id: "mistakes",
      kind: "prose",
      titleKey: "lesson.japan-income-tax.mistakes.title",
      bodyKey: "lesson.japan-income-tax.mistakes.body",
    },
    {
      id: "limits",
      kind: "prose",
      titleKey: "lesson.japan-income-tax.limits.title",
      bodyKey: "lesson.japan-income-tax.limits.body",
    },
    {
      id: "faq",
      kind: "faq",
      questionKey: "lesson.japan-income-tax.faq.q",
      answerKey: "lesson.japan-income-tax.faq.a",
    },
    {
      id: "sources",
      kind: "prose",
      titleKey: "lesson.japan-income-tax.sources.title",
      bodyKey: "lesson.japan-income-tax.sources.body",
    },
  ],
};
