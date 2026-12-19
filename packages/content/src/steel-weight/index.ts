import type { Lesson } from "../schema";

const mass = { symbol: "W", nameKey: "lesson.steel-weight.variable.mass" };
const length = { symbol: "L", nameKey: "lesson.steel-weight.variable.length" };
const count = { symbol: "n", nameKey: "steel-weight.field.quantity" };

export const lesson: Lesson = {
  calculatorId: "steel-weight",
  blocks: [
    {
      id: "intro",
      kind: "prose",
      titleKey: "lesson.steel-weight.intro.title",
      bodyKey: "lesson.steel-weight.intro.body",
    },
    {
      id: "method",
      kind: "prose",
      titleKey: "lesson.steel-weight.method.title",
      bodyKey: "lesson.steel-weight.method.body",
    },
    {
      id: "formula-rebar",
      kind: "formula",
      bodyKey: "lesson.steel-weight.formula.rebar",
      variables: [
        mass,
        { symbol: "w", nameKey: "lesson.steel-weight.variable.unit-mass" },
        length,
        count,
      ],
    },
    {
      id: "formula-plate",
      kind: "formula",
      bodyKey: "lesson.steel-weight.formula.plate",
      variables: [
        mass,
        { symbol: "t", nameKey: "lesson.steel-weight.variable.thickness" },
        { symbol: "A", nameKey: "lesson.steel-weight.variable.area" },
        count,
      ],
    },
    {
      id: "formula-pipe",
      kind: "formula",
      bodyKey: "lesson.steel-weight.formula.pipe",
      variables: [
        mass,
        { symbol: "D", nameKey: "lesson.steel-weight.variable.diameter" },
        { symbol: "t", nameKey: "lesson.steel-weight.variable.thickness" },
        length,
        count,
      ],
    },
    {
      id: "example-1",
      kind: "example",
      titleKey: "lesson.steel-weight.example.1",
      operation: "rebar",
      inputs: { size: "d13", length: "6", quantity: "100" },
      expected: "597",
      workingKey: "steel-weight.working.rebar",
    },
    {
      id: "example-2",
      kind: "example",
      titleKey: "lesson.steel-weight.example.2",
      operation: "steel-plate",
      inputs: {
        thickness: "10",
        width: "1000",
        plateLength: "2000",
        quantity: "3",
      },
      expected: "471",
      workingKey: "steel-weight.working.steel-plate",
    },
    {
      id: "example-3",
      kind: "example",
      titleKey: "lesson.steel-weight.example.3",
      operation: "rebar",
      inputs: { size: "d22", length: "8.5", quantity: "24" },
      expected: "620.16",
      workingKey: "steel-weight.working.rebar",
    },
    {
      id: "visual",
      kind: "visual",
      visualKey: "steel-weight.visual.description",
      alternativeKey: "steel-weight.visual.alternative",
    },
    {
      id: "mistakes",
      kind: "prose",
      titleKey: "lesson.steel-weight.mistakes.title",
      bodyKey: "lesson.steel-weight.mistakes.body",
    },
    {
      id: "limits",
      kind: "prose",
      titleKey: "lesson.steel-weight.limits.title",
      bodyKey: "lesson.steel-weight.limits.body",
    },
    {
      id: "faq",
      kind: "faq",
      questionKey: "lesson.steel-weight.faq.q",
      answerKey: "lesson.steel-weight.faq.a",
    },
    {
      id: "sources",
      kind: "prose",
      titleKey: "lesson.steel-weight.sources.title",
      bodyKey: "lesson.steel-weight.sources.body",
    },
  ],
};
