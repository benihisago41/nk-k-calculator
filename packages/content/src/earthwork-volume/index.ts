import type { Lesson } from "../schema";

const bank = { symbol: "V", nameKey: "earthwork-volume.visual.bank" };

export const lesson: Lesson = {
  calculatorId: "earthwork-volume",
  blocks: [
    {
      id: "intro",
      kind: "prose",
      titleKey: "lesson.earthwork-volume.intro.title",
      bodyKey: "lesson.earthwork-volume.intro.body",
    },
    {
      id: "method",
      kind: "prose",
      titleKey: "lesson.earthwork-volume.method.title",
      bodyKey: "lesson.earthwork-volume.method.body",
    },
    {
      id: "formula-area",
      kind: "formula",
      bodyKey: "lesson.earthwork-volume.formula.area",
      variables: [
        { symbol: "V", nameKey: "lesson.earthwork-volume.variable.volume" },
        { symbol: "A₁", nameKey: "earthwork-volume.field.area1" },
        { symbol: "A₂", nameKey: "earthwork-volume.field.area2" },
        { symbol: "d", nameKey: "earthwork-volume.field.distance" },
      ],
    },
    {
      id: "formula-loose",
      kind: "formula",
      bodyKey: "lesson.earthwork-volume.formula.loose",
      variables: [
        { symbol: "Vₗ", nameKey: "earthwork-volume.visual.loose" },
        bank,
        { symbol: "L", nameKey: "earthwork-volume.field.looseFactor" },
      ],
    },
    {
      id: "formula-compacted",
      kind: "formula",
      bodyKey: "lesson.earthwork-volume.formula.compacted",
      variables: [
        { symbol: "Vc", nameKey: "earthwork-volume.visual.compacted" },
        bank,
        { symbol: "C", nameKey: "earthwork-volume.field.compactFactor" },
      ],
    },
    {
      id: "example-1",
      kind: "example",
      titleKey: "lesson.earthwork-volume.example.1",
      operation: "average-end-area",
      inputs: { area1: "12.5", area2: "15.5", distance: "20" },
      expected: "280",
      workingKey: "earthwork-volume.working.average-end-area",
    },
    {
      id: "example-2",
      kind: "example",
      titleKey: "lesson.earthwork-volume.example.2",
      operation: "loose-volume",
      inputs: { bank: "250", looseFactor: "1.25" },
      expected: "312.5",
      workingKey: "earthwork-volume.working.loose-volume",
    },
    {
      id: "example-3",
      kind: "example",
      titleKey: "lesson.earthwork-volume.example.3",
      operation: "compacted-volume",
      inputs: { bank: "250", compactFactor: "0.9" },
      expected: "225",
      workingKey: "earthwork-volume.working.compacted-volume",
    },
    {
      id: "example-4",
      kind: "example",
      titleKey: "lesson.earthwork-volume.example.4",
      operation: "bank-for-fill",
      inputs: { fill: "450", compactFactor: "0.9" },
      expected: "500",
      workingKey: "earthwork-volume.working.bank-for-fill",
    },
    {
      id: "visual",
      kind: "visual",
      visualKey: "earthwork-volume.visual.description",
      alternativeKey: "earthwork-volume.visual.alternative",
    },
    {
      id: "factors",
      kind: "prose",
      titleKey: "lesson.earthwork-volume.factors.title",
      bodyKey: "lesson.earthwork-volume.factors.body",
    },
    {
      id: "mistakes",
      kind: "prose",
      titleKey: "lesson.earthwork-volume.mistakes.title",
      bodyKey: "lesson.earthwork-volume.mistakes.body",
    },
    {
      id: "limits",
      kind: "prose",
      titleKey: "lesson.earthwork-volume.limits.title",
      bodyKey: "lesson.earthwork-volume.limits.body",
    },
    {
      id: "faq",
      kind: "faq",
      questionKey: "lesson.earthwork-volume.faq.q",
      answerKey: "lesson.earthwork-volume.faq.a",
    },
    {
      id: "sources",
      kind: "prose",
      titleKey: "lesson.earthwork-volume.sources.title",
      bodyKey: "lesson.earthwork-volume.sources.body",
    },
  ],
};
