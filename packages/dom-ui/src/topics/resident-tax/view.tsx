import type {
  ErrorCode,
  Result,
} from "../../../../calculators/src/resident-tax";
import {
  CompareBars,
  fillMessage,
  StatGrid,
  VizFigure,
} from "../../components/viz";
import { messageText } from "../../lesson-text";
import type { TopicViewProps } from "../../view-contract";
import { FinanceTopic, financeFormat } from "../finance-topic";
import { adapter, moneyArgs } from "./adapter";

const parts = ["city", "prefecture", "perCapita", "forest"] as const;

export default function View(props: TopicViewProps) {
  const { messages, locale } = props;
  const f = financeFormat(messages, locale);
  const m = (key: string) =>
    messageText(messages, `resident-tax.visual.${key}`);
  return (
    <FinanceTopic<Result, ErrorCode>
      {...props}
      adapter={adapter}
      moneyArgs={moneyArgs}
      digits={2}
      answerText={(r) => f.usd(r.answer.value)}
      visual={(r) => {
        const v = r.visual;
        const share = (Number(v.total) / Number(v.pay)) * 100;
        return (
          <VizFigure
            caption={m("caption")}
            summary={fillMessage(m("summary"), {
              pay: f.usd(v.pay),
              total: f.usd(v.total),
            })}
            note={m("note")}
          >
            <CompareBars
              rows={parts.map((id) => ({
                label: m(id),
                value: Number(v[id]),
                display: f.usd(v[id]),
              }))}
            />
            <StatGrid
              items={[
                {
                  label: m("per-month"),
                  display: f.usd(String(Math.floor(Number(v.total) / 12))),
                  emphasis: true,
                },
                { label: m("share"), display: f.percent(share.toFixed(1), 1) },
                { label: m("net"), display: f.usd(v.net) },
                { label: m("taxable"), display: f.usd(v.taxable) },
              ]}
            />
          </VizFigure>
        );
      }}
    />
  );
}
