import type {
  ErrorCode,
  Result,
} from "../../../../calculators/src/japan-income-tax";
import {
  fillMessage,
  SplitBar,
  StatGrid,
  VizFigure,
} from "../../components/viz";
import { messageText } from "../../lesson-text";
import type { TopicViewProps } from "../../view-contract";
import { FinanceTopic, financeFormat } from "../finance-topic";
import { adapter, moneyArgs } from "./adapter";

const parts = [
  ["outside", "muted"],
  ["deducted", "soft"],
  ["taxable", "accent"],
] as const;

export default function View(props: TopicViewProps) {
  const { messages, locale } = props;
  const f = financeFormat(messages, locale);
  const m = (key: string) =>
    messageText(messages, `japan-income-tax.visual.${key}`);
  return (
    <FinanceTopic<Result, ErrorCode>
      {...props}
      adapter={adapter}
      moneyArgs={moneyArgs}
      digits={2}
      answerText={(r) => f.usd(r.answer.value)}
      visual={(r) => {
        const v = r.visual;
        const share = (Number(v.tax) / Number(v.pay)) * 100;
        return (
          <VizFigure
            caption={m("caption")}
            summary={fillMessage(m("summary"), {
              pay: f.usd(v.pay),
              taxable: f.usd(v.taxable),
              tax: f.usd(v.tax),
            })}
            note={m("note")}
          >
            <SplitBar
              total={{ label: m("pay"), display: f.usd(v.pay) }}
              parts={parts.map(([id, tone]) => ({
                label: m(id),
                value: Number(v[id]),
                display: f.usd(v[id]),
                tone,
              }))}
            />
            <StatGrid
              items={[
                { label: m("net"), display: f.usd(v.net) },
                { label: m("rate"), display: f.percent(v.rate) },
                {
                  label: m("share"),
                  display: f.percent(share.toFixed(1), 1),
                  emphasis: true,
                },
              ]}
            />
          </VizFigure>
        );
      }}
    />
  );
}
