import { DecimalValue } from "../../../../calculators/src/numeric/decimal";
import type {
  ErrorCode,
  Result,
} from "../../../../calculators/src/steel-weight";
import { Equation, StatGrid, VizFigure } from "../../components/viz";
import type { TopicViewProps } from "../../view-contract";
import { renderConstructionWorking } from "../construction-format";
import { ConstructionTopic } from "../construction-view";
import { adapter } from "./adapter";

export default function View(props: TopicViewProps) {
  return (
    <ConstructionTopic<Result, ErrorCode>
      {...props}
      adapter={adapter}
      digits={2}
      unit={(_, msg) => msg("steel-weight.answer.unit")}
      renderStep={(step) =>
        renderConstructionWorking(step, props.messages, props.locale)
      }
      visual={({ result, show, msg }) => {
        const v = result.visual;
        const kilograms = (value: string) =>
          msg("steel-weight.visual.kilograms", { value: show(value) });
        const vars = {
          unitMass: msg(
            result.operation === "steel-plate"
              ? "steel-weight.visual.per-square-metre"
              : "steel-weight.visual.per-metre",
            { value: show(v.unitMass, 3) },
          ),
          each: kilograms(v.each),
          quantity: show(v.quantity, 0),
          answer: kilograms(v.answer),
          tonnes: msg("steel-weight.visual.tonne-value", {
            value: show(new DecimalValue(v.answer).div(1000).toFixed(), 3),
          }),
        };
        return (
          <VizFigure
            caption={msg("steel-weight.visual.caption")}
            summary={msg("steel-weight.visual.summary", vars)}
            note={msg(v.descriptionKey)}
          >
            <Equation
              items={[
                {
                  label: msg("steel-weight.visual.each"),
                  display: vars.each,
                },
                { op: "×" },
                {
                  label: msg("steel-weight.visual.pieces"),
                  display: vars.quantity,
                },
                { op: "=" },
                {
                  label: msg("steel-weight.visual.total"),
                  display: vars.answer,
                  emphasis: true,
                },
              ]}
            />
            <StatGrid
              items={[
                {
                  label: msg("steel-weight.visual.unit-mass"),
                  display: vars.unitMass,
                },
                {
                  label: msg("steel-weight.visual.tonnes"),
                  display: vars.tonnes,
                },
              ]}
            />
          </VizFigure>
        );
      }}
    />
  );
}
