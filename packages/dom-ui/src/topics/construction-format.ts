import type {
  FieldDescriptor,
  WorkingStep,
} from "../../../calculators/src/contracts";
import {
  formatDecimal,
  parseLocaleDecimal,
  renderWorkingStep,
} from "../../../i18n/src/en";
import type { ExamplePresenter } from "../example-presentation";
import { messageText } from "../lesson-text";
import type { TopicAdapter } from "../topic";
import { shownInput } from "./finance-format";

/**
 * Choices pass through as their id, whole counts accept digits only, and every
 * other number follows the locale.
 */
export function parseConstructionField(
  raw: string,
  locale: string,
  field: FieldDescriptor,
) {
  if (field.input === "choice")
    return raw
      ? ({ state: "valid", canonical: raw } as const)
      : ({ state: "incomplete" } as const);
  if (field.input !== "integer") return parseLocaleDecimal(raw, locale);
  const text = raw.trim();
  if (text === "") return { state: "incomplete" } as const;
  return /^\d+$/.test(text)
    ? ({ state: "valid", canonical: text } as const)
    : ({ state: "invalid", reason: "invalid-character" } as const);
}

/**
 * Irrational steps (a circle's area, for example) are shown to six decimal
 * places; the engine still passes the unrounded value to the next step.
 */
export const WORKING_DIGITS = 6;
export function renderConstructionWorking(
  step: WorkingStep,
  messages: Readonly<Record<string, string>>,
  locale: string,
): string {
  const args = Object.fromEntries(
    Object.entries(step.args).map(([name, arg]) => [
      name,
      arg.kind === "decimal"
        ? {
            kind: "text" as const,
            value: formatDecimal(arg.value, locale, {
              fractionDigits: WORKING_DIGITS,
            }),
          }
        : arg,
    ]),
  );
  return renderWorkingStep({ ...step, args }, { locale, messages });
}

/** Lesson examples: choice labels, the page's answer and the same working. */
export function constructionExamplePresenter<
  R extends { answer: { value: string }; working: readonly WorkingStep[] },
>(
  adapter: TopicAdapter<R, string>,
  digits: number,
  unitKey: string,
): ExamplePresenter {
  return (example, locale, messages) => {
    const descriptor = adapter.descriptors.find(
      (d) => d.id === example.operation,
    );
    if (!descriptor) return { ok: false, reason: "unsupported-operation" };
    const output = adapter.calculate(example.operation, { ...example.inputs });
    if (!output.ok) return { ok: false, reason: "engine-failed" };
    const answer = formatDecimal(output.result.answer.value, locale, {
      fractionDigits: digits,
    });
    return {
      ok: true,
      fields: descriptor.fields.map((field) => ({
        id: field.id,
        label: messageText(messages, field.labelKey),
        value: shownInput(
          field,
          example.inputs[field.id] ?? "",
          locale,
          messages,
        ),
      })),
      answer: `${answer} ${messageText(messages, unitKey)}`,
      working: output.result.working.map((step) =>
        renderConstructionWorking(step, messages, locale),
      ),
    };
  };
}
