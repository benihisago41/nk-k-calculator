import type {
  ErrorCode,
  Result,
} from "../../../../calculators/src/earthwork-volume";
import { CompareBars, VizFigure } from "../../components/viz";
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
      unit={(_, msg) => msg("earthwork-volume.answer.unit")}
      renderStep={(step) =>
        renderConstructionWorking(step, props.messages, props.locale)
      }
      visual={({ result, show, msg }) => {
        const v = result.visual;
        const unit = v.kind === "sections" ? "square" : "cubic";
        const rows = v.rows.map((row) => ({
          label: msg(`earthwork-volume.visual.${row.id}`),
          value: Number(row.value),
          display: msg(`earthwork-volume.visual.${unit}`, {
            value: show(row.value),
          }),
          tone: row.emphasis ? ("accent" as const) : ("soft" as const),
        }));
        const items = new Intl.ListFormat(props.locale).format(
          rows.map((row) =>
            msg("earthwork-volume.visual.item", {
              label: row.label,
              value: row.display,
            }),
          ),
        );
        return (
          <VizFigure
            caption={msg(`earthwork-volume.visual.caption.${v.kind}`)}
            summary={msg("earthwork-volume.visual.summary", {
              items,
              answer: show(result.answer.value),
            })}
            note={msg(v.descriptionKey)}
          >
            <CompareBars rows={rows} />
          </VizFigure>
        );
      }}
    />
  );
}
