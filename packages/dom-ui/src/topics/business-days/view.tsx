import { SplitBar, VizFigure } from "../../components/viz";
import type { TopicViewProps } from "../../view-contract";
import {
  countKey,
  type DateTimeContext,
  DateTimeTopic,
  formatCivilDate,
} from "../date-time-topic";
import { adapter } from "./adapter";

const argument = (context: DateTimeContext, name: string): string => {
  const arg = context.result.working[0]?.args[name];
  return arg && "value" in arg ? arg.value : "";
};

function weekday(canonical: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    timeZone: "UTC",
  }).format(new Date(`${canonical}T00:00:00Z`));
}

export const businessDaysAnswer = (context: DateTimeContext) => {
  const { result, locale, show, text } = context;
  if (context.operationId === "add-business-days") {
    const date = argument(context, "date");
    return text("business-days.answer.date", {
      date: formatCivilDate(date, locale),
      weekday: weekday(date, locale),
    });
  }
  return text(
    countKey(
      result.answer.value,
      "business-days.answer.one",
      "business-days.answer.other",
    ),
    { days: show(result.answer.value) },
  );
};

const parts = [
  ["business", "accent"],
  ["weekends", "soft"],
  ["holidays", "ink"],
  ["closures", "muted"],
] as const;

export default function View(props: TopicViewProps) {
  return (
    <DateTimeTopic
      {...props}
      adapter={adapter}
      answer={businessDaysAnswer}
      visual={(context) => {
        const { show, text } = context;
        const value = (name: string) => argument(context, name);
        const days = (name: string) =>
          text("business-days.visual.days", { days: show(value(name)) });
        return (
          <VizFigure
            caption={text("business-days.visual.caption")}
            summary={text("business-days.visual.summary", {
              total: show(value("total")),
              business: show(value("business")),
              weekends: show(value("weekends")),
              holidays: show(value("holidays")),
              closures: show(value("closures")),
            })}
          >
            <SplitBar
              total={{
                label: text("business-days.visual.total"),
                display: days("total"),
              }}
              parts={parts.map(([name, tone]) => ({
                label: text(`business-days.field.${name}`),
                value: Number(value(name)),
                display: days(name),
                tone,
              }))}
            />
          </VizFigure>
        );
      }}
    />
  );
}
