import { forRegion } from "../region";
import type { Lesson } from "../schema";

const example = (
  id: string,
  operation: "add-tax" | "remove-tax",
  inputs: { price: string; rate: string; rounding: string },
  expected: string,
) =>
  ({
    id: `example-${id}`,
    kind: "example",
    titleKey: `lesson.consumption-tax.example.${id}`,
    operation,
    inputs,
    expected,
    workingKey: `consumption-tax.working.${operation}`,
  }) as const;

const base: Lesson = {
  calculatorId: "consumption-tax",
  blocks: [
    {
      id: "intro",
      kind: "prose",
      titleKey: "lesson.consumption-tax.intro.title",
      bodyKey: "lesson.consumption-tax.intro.body",
    },
    {
      id: "method",
      kind: "prose",
      titleKey: "lesson.consumption-tax.method.title",
      bodyKey: "lesson.consumption-tax.method.body",
    },
    {
      id: "formula-add-tax",
      kind: "formula",
      bodyKey: "lesson.consumption-tax.formula.add-tax",
      variables: [
        { symbol: "T", nameKey: "consumption-tax.visual.tax" },
        { symbol: "N", nameKey: "consumption-tax.visual.net" },
        { symbol: "G", nameKey: "consumption-tax.visual.gross" },
        { symbol: "r", nameKey: "consumption-tax.field.rate" },
      ],
    },
    {
      id: "formula-remove-tax",
      kind: "formula",
      bodyKey: "lesson.consumption-tax.formula.remove-tax",
      variables: [
        { symbol: "T", nameKey: "consumption-tax.visual.tax" },
        { symbol: "N", nameKey: "consumption-tax.visual.net" },
        { symbol: "G", nameKey: "consumption-tax.visual.gross" },
        { symbol: "r", nameKey: "consumption-tax.field.rate" },
      ],
    },
    example(
      "1",
      "add-tax",
      { price: "1000", rate: "rate-10", rounding: "floor" },
      "1100",
    ),
    example(
      "2",
      "remove-tax",
      { price: "1080", rate: "rate-8", rounding: "floor" },
      "1000",
    ),
    example(
      "3",
      "add-tax",
      { price: "1.98", rate: "rate-8", rounding: "floor" },
      "2.13",
    ),
    example(
      "4",
      "add-tax",
      { price: "1000", rate: "rate-1", rounding: "floor" },
      "1010",
    ),
    {
      id: "visual",
      kind: "visual",
      visualKey: "consumption-tax.visual.description",
      alternativeKey: "consumption-tax.visual.alternative",
    },
    {
      id: "mistakes",
      kind: "prose",
      titleKey: "lesson.consumption-tax.mistakes.title",
      bodyKey: "lesson.consumption-tax.mistakes.body",
    },
    {
      id: "limits",
      kind: "prose",
      titleKey: "lesson.consumption-tax.limits.title",
      bodyKey: "lesson.consumption-tax.limits.body",
    },
    {
      id: "faq",
      kind: "faq",
      questionKey: "lesson.consumption-tax.faq.q",
      answerKey: "lesson.consumption-tax.faq.a",
    },
    {
      id: "sources",
      kind: "prose",
      titleKey: "lesson.consumption-tax.sources.title",
      bodyKey: "lesson.consumption-tax.sources.body",
    },
  ],
};

// 198 yen × 8% = 15.84 yen, settled down to 15 yen.
export const lesson = forRegion(base, {
  "example-3": {
    inputs: { price: "198", rate: "rate-8", rounding: "floor" },
    expected: "213",
  },
});
