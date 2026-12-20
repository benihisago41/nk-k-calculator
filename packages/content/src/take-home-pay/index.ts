import type { Lesson } from "../schema";

const example = (
  id: string,
  operation: "kyokai-year" | "union-year",
  inputs: Readonly<Record<string, string>>,
  expected: string,
) =>
  ({
    id: `example-${id}`,
    kind: "example",
    titleKey: `lesson.take-home-pay.example.${id}`,
    operation,
    inputs: {
      business: "general",
      spouse: "without",
      under16: "0",
      from16: "0",
      from19: "0",
      from23: "0",
      ...inputs,
    },
    expected,
    workingKey: "take-home-pay.working.total",
  }) as const;

export const lesson: Lesson = {
  calculatorId: "take-home-pay",
  blocks: [
    {
      id: "intro",
      kind: "prose",
      titleKey: "lesson.take-home-pay.intro.title",
      bodyKey: "lesson.take-home-pay.intro.body",
    },
    {
      id: "method",
      kind: "prose",
      titleKey: "lesson.take-home-pay.method.title",
      bodyKey: "lesson.take-home-pay.method.body",
    },
    {
      id: "formula",
      kind: "formula",
      bodyKey: "lesson.take-home-pay.formula",
      variables: [
        { symbol: "N", nameKey: "take-home-pay.symbol.take-home" },
        { symbol: "G", nameKey: "take-home-pay.symbol.gross" },
        { symbol: "S", nameKey: "take-home-pay.symbol.insurance" },
        { symbol: "I", nameKey: "take-home-pay.symbol.income-tax" },
        { symbol: "R", nameKey: "take-home-pay.symbol.resident-tax" },
      ],
    },
    // 4,600,000 − 675,740 − 77,800 − 215,800.
    example(
      "1",
      "kyokai-year",
      {
        monthly: "300000",
        bonus: "500000",
        times: "2",
        prefecture: "tokyo",
        age: "under-40",
      },
      "3630660",
    ),
    // 3,600,000 − 542,340 − 24,300 − 113,600.
    example(
      "2",
      "union-year",
      {
        monthly: "300000",
        bonus: "0",
        times: "0",
        healthRate: "4.5",
        careRate: "0.8",
        spouse: "with",
      },
      "2919760",
    ),
    // 18,000,000 − 2,101,364 − 2,871,800 − 1,339,200.
    example(
      "3",
      "kyokai-year",
      {
        monthly: "1000000",
        bonus: "3000000",
        times: "2",
        prefecture: "tokyo",
        age: "from-40-to-64",
        under16: "1",
      },
      "11687636",
    ),
    {
      id: "visual",
      kind: "visual",
      visualKey: "take-home-pay.visual.description",
      alternativeKey: "take-home-pay.visual.alternative",
    },
    {
      id: "mistakes",
      kind: "prose",
      titleKey: "lesson.take-home-pay.mistakes.title",
      bodyKey: "lesson.take-home-pay.mistakes.body",
    },
    {
      id: "limits",
      kind: "prose",
      titleKey: "lesson.take-home-pay.limits.title",
      bodyKey: "lesson.take-home-pay.limits.body",
    },
    {
      id: "faq",
      kind: "faq",
      questionKey: "lesson.take-home-pay.faq.q",
      answerKey: "lesson.take-home-pay.faq.a",
    },
    {
      id: "sources",
      kind: "prose",
      titleKey: "lesson.take-home-pay.sources.title",
      bodyKey: "lesson.take-home-pay.sources.body",
    },
  ],
};
