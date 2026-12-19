import type {
  ErrorCode,
  Result,
} from "../../../../calculators/src/social-insurance";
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

const premiums = [
  "pension",
  "health",
  "care",
  "support",
  "employment",
] as const;

export default function View(props: TopicViewProps) {
  const { messages, locale } = props;
  const f = financeFormat(messages, locale);
  const m = (key: string) =>
    messageText(messages, `social-insurance.visual.${key}`);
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
              pension: f.usd(v.pension),
            })}
            note={m("note")}
          >
            <CompareBars
              rows={premiums
                .filter((id) => v[id] !== "0")
                .map((id) => ({
                  label: m(id),
                  value: Number(v[id]),
                  display: f.usd(v[id]),
                }))}
            />
            <StatGrid
              items={[
                { label: m("rest"), display: f.usd(v.rest), emphasis: true },
                {
                  label: m("share"),
                  display: f.percent(share.toFixed(1), 1),
                },
                { label: m("health-base"), display: f.usd(v.healthBase) },
                { label: m("pension-base"), display: f.usd(v.pensionBase) },
              ]}
            />
          </VizFigure>
        );
      }}
    />
  );
}
