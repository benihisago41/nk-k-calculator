import { expect, test } from "bun:test";
import { calculatorCatalog } from "../../calculators/src/catalog.generated";
import { evaluateDrafts } from "./evaluate";
import type { TopicAdapter } from "./topic";

const isAdapter = (value: unknown): value is TopicAdapter<unknown, string> =>
  typeof value === "object" &&
  value !== null &&
  "parseField" in value &&
  "descriptors" in value;

/**
 * The page reads every starting value through the adapter's own field parser,
 * which the engine tests never touch. Each operation must open with an answer,
 * and every choice must be selectable.
 */
test.each(
  calculatorCatalog.map((item) => item.id),
)("%s opens every operation with an answer", async (id) => {
  const module = await import(`./topics/${id}/adapter`);
  const adapter = Object.values(module).find(isAdapter);
  if (!adapter) throw new Error(`${id} exports no adapter`);
  for (const operation of adapter.descriptors) {
    const drafts = Object.fromEntries(
      operation.fields.map((field) => [field.id, field.defaultValue ?? ""]),
    );
    const evaluation = evaluateDrafts({
      operationId: operation.id,
      fields: operation.fields,
      drafts,
      locale: "en-US",
      parseField: (raw, locale, field) =>
        adapter.parseField(raw, locale, field),
      calculate: (fields) => adapter.calculate(operation.id, fields),
    });
    expect([operation.id, evaluation.status]).toEqual([operation.id, "ok"]);
    for (const field of operation.fields)
      for (const choice of field.choices ?? [])
        expect(adapter.parseField(choice.id, "en-US", field)).toEqual({
          state: "valid",
          canonical: choice.id,
        });
  }
});
