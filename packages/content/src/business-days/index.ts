import type { Lesson } from "../schema";

export const lesson: Lesson = {
  calculatorId: "business-days",
  blocks: [
    {
      id: "intro",
      kind: "prose",
      titleKey: "lesson.business-days.intro.title",
      bodyKey: "lesson.business-days.intro.body",
    },
    {
      id: "method",
      kind: "prose",
      titleKey: "lesson.business-days.method.title",
      bodyKey: "lesson.business-days.method.body",
    },
    {
      id: "formula",
      kind: "formula",
      bodyKey: "lesson.business-days.formula",
      variables: [
        { symbol: "B", nameKey: "business-days.field.business" },
        { symbol: "D", nameKey: "business-days.field.total" },
        { symbol: "W", nameKey: "business-days.field.weekends" },
        { symbol: "H", nameKey: "business-days.field.holidays" },
        { symbol: "Y", nameKey: "business-days.field.closures" },
      ],
    },
    {
      id: "example-1",
      kind: "example",
      titleKey: "lesson.business-days.example.1",
      operation: "count-business-days",
      inputs: { start: "2026-09-01", end: "2026-09-30", yearEnd: "closed" },
      expected: "19",
      workingKey: "business-days.working.count-business-days",
    },
    {
      id: "example-2",
      kind: "example",
      titleKey: "lesson.business-days.example.2",
      operation: "add-business-days",
      inputs: { start: "2026-04-28", days: "5", yearEnd: "closed" },
      expected: "13",
      workingKey: "business-days.working.add-business-days",
    },
    {
      id: "example-3",
      kind: "example",
      titleKey: "lesson.business-days.example.3",
      operation: "add-business-days",
      inputs: { start: "2026-12-25", days: "3", yearEnd: "closed" },
      expected: "11",
      workingKey: "business-days.working.add-business-days",
    },
    {
      id: "visual",
      kind: "visual",
      visualKey: "business-days.visual.description",
      alternativeKey: "business-days.visual.alternative",
    },
    {
      id: "mistakes",
      kind: "prose",
      titleKey: "lesson.business-days.mistakes.title",
      bodyKey: "lesson.business-days.mistakes.body",
    },
    {
      id: "limits",
      kind: "prose",
      titleKey: "lesson.business-days.limits.title",
      bodyKey: "lesson.business-days.limits.body",
    },
    {
      id: "faq",
      kind: "faq",
      questionKey: "lesson.business-days.faq.q",
      answerKey: "lesson.business-days.faq.a",
    },
    {
      id: "sources",
      kind: "prose",
      titleKey: "lesson.business-days.sources.title",
      bodyKey: "lesson.business-days.sources.body",
    },
  ],
};
