import type { Lesson } from "../schema";

const example = (
  id: string,
  inputs: Readonly<Record<string, string>>,
  expected: string,
) =>
  ({
    id: `example-${id}`,
    kind: "example",
    titleKey: `lesson.resident-tax.example.${id}`,
    operation: "resident-tax-year",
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
    workingKey: "resident-tax.working.total",
  }) as const;

export const lesson: Lesson = {
  calculatorId: "resident-tax",
  blocks: [
    {
      id: "intro",
      kind: "prose",
      titleKey: "lesson.resident-tax.intro.title",
      bodyKey: "lesson.resident-tax.intro.body",
    },
    {
      id: "method",
      kind: "prose",
      titleKey: "lesson.resident-tax.method.title",
      bodyKey: "lesson.resident-tax.method.body",
    },
    {
      id: "formula",
      kind: "formula",
      bodyKey: "lesson.resident-tax.formula",
      variables: [
        { symbol: "T", nameKey: "resident-tax.symbol.tax" },
        { symbol: "I", nameKey: "resident-tax.symbol.income" },
        { symbol: "D", nameKey: "resident-tax.symbol.deductions" },
        { symbol: "C", nameKey: "resident-tax.symbol.credit" },
      ],
    },
    // 2,430,000: 144,300 + 96,200 + 5,000.
    example("1", { pay: "5000000", insurance: "700000" }, "245500"),
    // 1,770,000: 101,700 + 67,800 + 5,000.
    example(
      "2",
      { pay: "5000000", insurance: "700000", spouse: "with", from16: "1" },
      "174500",
    ),
    // Income of 450,000 is exactly the exemption line.
    example("3", { pay: "1190000", insurance: "0" }, "0"),
    // Income 1,121,000, so only 1,000 above the line can be taken.
    example("4", { pay: "1861000", insurance: "0", spouse: "with" }, "6000"),
    {
      id: "visual",
      kind: "visual",
      visualKey: "resident-tax.visual.description",
      alternativeKey: "resident-tax.visual.alternative",
    },
    {
      id: "mistakes",
      kind: "prose",
      titleKey: "lesson.resident-tax.mistakes.title",
      bodyKey: "lesson.resident-tax.mistakes.body",
    },
    {
      id: "limits",
      kind: "prose",
      titleKey: "lesson.resident-tax.limits.title",
      bodyKey: "lesson.resident-tax.limits.body",
    },
    {
      id: "faq",
      kind: "faq",
      questionKey: "lesson.resident-tax.faq.q",
      answerKey: "lesson.resident-tax.faq.a",
    },
    {
      id: "sources",
      kind: "prose",
      titleKey: "lesson.resident-tax.sources.title",
      bodyKey: "lesson.resident-tax.sources.body",
    },
  ],
};
