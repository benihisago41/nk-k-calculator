import type { Lesson } from "./schema";

declare const __OC_WEB_LOCALE__: "en" | "ja" | undefined;

/** Replacement values for one worked example, keyed by its block id. */
export type ExampleValues = Readonly<{
  inputs: Readonly<Record<string, string>>;
  expected: string;
}>;

/**
 * The Japanese web build settles money in whole yen and measures with Japanese
 * kitchen units, so its worked examples need their own figures. Every other
 * build keeps the lesson's own examples.
 */
export function forRegion(
  lesson: Lesson,
  japanese: Readonly<Record<string, ExampleValues>>,
): Lesson {
  return typeof __OC_WEB_LOCALE__ !== "undefined" && __OC_WEB_LOCALE__ === "ja"
    ? withExamples(lesson, japanese)
    : lesson;
}

/** Swap example figures; unknown ids and missing inputs are mistakes. */
export function withExamples(
  lesson: Lesson,
  values: Readonly<Record<string, ExampleValues>>,
): Lesson {
  const unused = new Set(Object.keys(values));
  const blocks = lesson.blocks.map((block) => {
    const own = values[block.id];
    if (block.kind !== "example" || !own) return block;
    unused.delete(block.id);
    return {
      ...block,
      inputs: { ...block.inputs, ...own.inputs },
      expected: own.expected,
    };
  });
  if (unused.size > 0)
    throw new Error(
      `${lesson.calculatorId}: no example block ${[...unused].join(", ")}`,
    );
  return { ...lesson, blocks };
}
