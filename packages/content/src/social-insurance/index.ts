import type { Lesson } from "../schema";

const example = (
  id: string,
  operation: "kyokai-monthly" | "kyokai-bonus" | "union-monthly",
  inputs: Readonly<Record<string, string>>,
  expected: string,
) =>
  ({
    id: `example-${id}`,
    kind: "example",
    titleKey: `lesson.social-insurance.example.${id}`,
    operation,
    inputs,
    expected,
    workingKey: "social-insurance.working.total",
  }) as const;

export const lesson: Lesson = {
  calculatorId: "social-insurance",
  blocks: [
    {
      id: "intro",
      kind: "prose",
      titleKey: "lesson.social-insurance.intro.title",
      bodyKey: "lesson.social-insurance.intro.body",
    },
    {
      id: "method",
      kind: "prose",
      titleKey: "lesson.social-insurance.method.title",
      bodyKey: "lesson.social-insurance.method.body",
    },
    {
      id: "formula",
      kind: "formula",
      bodyKey: "lesson.social-insurance.formula",
      variables: [
        { symbol: "T", nameKey: "social-insurance.symbol.total" },
        { symbol: "H", nameKey: "social-insurance.symbol.health-base" },
        { symbol: "P", nameKey: "social-insurance.symbol.pension-base" },
        { symbol: "W", nameKey: "social-insurance.symbol.pay" },
        { symbol: "h", nameKey: "social-insurance.symbol.health-rate" },
        { symbol: "c", nameKey: "social-insurance.symbol.care-rate" },
        { symbol: "e", nameKey: "social-insurance.symbol.employment-rate" },
      ],
    },
    // 300,000 × (4.925% + 0.115% + 9.15% + 0.5%).
    example(
      "1",
      "kyokai-monthly",
      {
        pay: "300000",
        prefecture: "tokyo",
        age: "under-40",
        business: "general",
      },
      "44070",
    ),
    // 24,087.5 → 24,087; 471.5 → 471; 37,515; 2,460.
    example(
      "2",
      "kyokai-monthly",
      {
        pay: "410000",
        prefecture: "osaka",
        age: "from-40-to-64",
        business: "construction",
      },
      "64533",
    ),
    // 24,625; 575; 45,750; 2,502.5 → 2,502.
    example(
      "3",
      "kyokai-bonus",
      {
        pay: "500500",
        prefecture: "tokyo",
        age: "under-40",
        business: "general",
      },
      "73452",
    ),
    // 15,900; 345; 27,450; 1,500.
    example(
      "4",
      "union-monthly",
      {
        pay: "300000",
        healthRate: "4.5",
        careRate: "0.8",
        business: "general",
      },
      "45195",
    ),
    {
      id: "visual",
      kind: "visual",
      visualKey: "social-insurance.visual.description",
      alternativeKey: "social-insurance.visual.alternative",
    },
    {
      id: "mistakes",
      kind: "prose",
      titleKey: "lesson.social-insurance.mistakes.title",
      bodyKey: "lesson.social-insurance.mistakes.body",
    },
    {
      id: "limits",
      kind: "prose",
      titleKey: "lesson.social-insurance.limits.title",
      bodyKey: "lesson.social-insurance.limits.body",
    },
    {
      id: "faq",
      kind: "faq",
      questionKey: "lesson.social-insurance.faq.q",
      answerKey: "lesson.social-insurance.faq.a",
    },
    {
      id: "sources",
      kind: "prose",
      titleKey: "lesson.social-insurance.sources.title",
      bodyKey: "lesson.social-insurance.sources.body",
    },
  ],
};
