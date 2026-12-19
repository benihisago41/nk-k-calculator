import type {
  ErrorCode,
  Result,
} from "../../../../calculators/src/take-home-pay";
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
  ["take-home", "takeHome", "accent"],
  ["insurance", "insurance", "soft"],
  ["income-tax", "incomeTax", "ink"],
  ["resident-tax", "residentTax", "muted"],
] as const;

export default function View(props: TopicViewProps) {
  const { messages, locale } = props;
  const f = financeFormat(messages, locale);
  const m = (key: string) =>
    messageText(messages, `take-home-pay.visual.${key}`);
  return (
    <FinanceTopic<Result, ErrorCode>
      {...props}
      adapter={adapter}
      moneyArgs={moneyArgs}
      digits={2}
      answerText={(r) => f.usd(r.answer.value)}
      visual={(r) => {
        const v = r.visual;
        const share = (Number(v.takeHome) / Number(v.gross)) * 100;
        const withheld = BigInt(v.gross) - BigInt(v.takeHome);
        return (
          <VizFigure
            caption={m("caption")}
            summary={fillMessage(m("summary"), {
              gross: f.usd(v.gross),
              takeHome: f.usd(v.takeHome),
              perMonth: f.usd(v.perMonth),
            })}
            note={m("note")}
          >
            <SplitBar
              total={{ label: m("gross"), display: f.usd(v.gross) }}
              parts={parts.map(([label, id, tone]) => ({
                label: m(label),
                value: Number(v[id]),
                display: f.usd(v[id]),
                tone,
              }))}
            />
            <StatGrid
              items={[
                {
                  label: m("per-month"),
                  display: f.usd(v.perMonth),
                  emphasis: true,
                },
                { label: m("share"), display: f.percent(share.toFixed(1), 1) },
                { label: m("withheld"), display: f.usd(withheld.toString()) },
              ]}
            />
          </VizFigure>
        );
      }}
    />
  );
}
