import type {
  ErrorCode,
  Result,
} from "../../../../calculators/src/consumption-tax";
import { fillMessage, SplitBar, VizFigure } from "../../components/viz";
import { messageText } from "../../lesson-text";
import type { TopicViewProps } from "../../view-contract";
import { FinanceTopic, financeFormat } from "../finance-topic";
import { adapter, moneyArgs } from "./adapter";

export default function View(props: TopicViewProps) {
  const { messages, locale } = props;
  const f = financeFormat(messages, locale);
  const m = (key: string) => messageText(messages, key);
  return (
    <FinanceTopic<Result, ErrorCode>
      {...props}
      adapter={adapter}
      moneyArgs={moneyArgs}
      digits={2}
      answerText={(r) => f.usd(r.answer.value)}
      visual={(r) => {
        const v = r.visual;
        const vars = {
          net: f.usd(v.net),
          tax: f.usd(v.tax),
          gross: f.usd(v.gross),
          rate: f.percent(v.rate),
        };
        return (
          <VizFigure
            caption={m("consumption-tax.visual.caption")}
            summary={fillMessage(m("consumption-tax.visual.summary"), vars)}
            note={m("consumption-tax.visual.note")}
          >
            <SplitBar
              total={{
                label: m("consumption-tax.visual.gross"),
                display: vars.gross,
              }}
              parts={[
                {
                  label: m("consumption-tax.visual.net"),
                  value: Number(v.net),
                  display: vars.net,
                  tone: "soft",
                },
                {
                  label: m("consumption-tax.visual.tax"),
                  value: Number(v.tax),
                  display: vars.tax,
                  tone: "accent",
                },
              ]}
            />
          </VizFigure>
        );
      }}
    />
  );
}
