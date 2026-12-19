import type { messages as en } from "../../topics/final-grade";

export const messages = {
  "final-grade.operation.final-required": "期末試験で必要な得点",
  "final-grade.operation.final-projected": "最終成績の見込み",
  "final-grade.operation.final-current-needed": "平常点で必要な成績",
  "final-grade.field.current": "現在の成績",
  "final-grade.field.target": "目標の成績",
  "final-grade.field.finalScore": "期末試験の得点",
  "final-grade.field.finalWeight": "期末試験の比重",
  "final-grade.unit.pct": "パーセント（%）",
  "final-grade.answer.percent": "%",
  "final-grade.working.final-required":
    "f = (T − c × (1 − w)) ÷ w = ({target} − {current} × (1 − {finalWeight}%)) ÷ {finalWeight}% = {answer}%",
  "final-grade.working.final-projected":
    "G = c × (1 − w) + f × w = {current} × (1 − {finalWeight}%) + {finalScore} × {finalWeight}% = {answer}%",
  "final-grade.working.final-current-needed":
    "c = (T − f × w) ÷ (1 − w) = ({target} − {finalScore} × {finalWeight}%) ÷ (1 − {finalWeight}%) = {answer}%",
  "final-grade.formula.final-required": "f = (T − c × (1 − w)) ÷ w",
  "final-grade.formula.final-projected": "G = c × (1 − w) + f × w",
  "final-grade.formula.final-current-needed": "c = (T − f × w) ÷ (1 − w)",
  "final-grade.symbol.w": "期末試験の比重（小数。30%なら0.3）",
  "final-grade.symbol.G": "科目の最終成績",
  "final-grade.example.final-required": "比重30%の期末試験で80%から83%に上げる",
  "final-grade.example.final-projected": "平常点80%、期末試験90%の場合",
  "final-grade.example.final-current-needed":
    "期末試験が90%のとき、最終成績83%を目指す",
  "final-grade.visual.caption.final-required":
    "期末試験で現在の成績を目標まで引き上げる",
  "final-grade.visual.caption.final-projected":
    "最終成績は平常点と期末試験の間になる",
  "final-grade.visual.caption.final-current-needed":
    "目標に足りない分を平常点で補う",
  "final-grade.visual.summary.final-required":
    "現在の{current}%から目標の{target}%に届くには、比重{finalWeight}%の期末試験で{answer}%が必要です。",
  "final-grade.visual.summary.final-projected":
    "平常点{current}%と、比重{finalWeight}%の期末試験{finalScore}%で、最終成績は{answer}%です。",
  "final-grade.visual.summary.final-current-needed":
    "比重{finalWeight}%の期末試験が{finalScore}%のとき、{target}%に届くには平常点で{answer}%が必要です。",
  "final-grade.visual.current": "現在",
  "final-grade.visual.target": "目標",
  "final-grade.visual.final": "期末",
  "final-grade.visual.course": "最終成績",
  "final-grade.visual.needed": "必要",
  "final-grade.visual.coursework": "平常点",
  "final-grade.visual.over": "100%を超えるため、加点がなければ届きません",
  "final-grade.visual.under": "0%未満のため、0点でも目標に届きます",
  "final-grade.visual.lesson":
    "答えの下の目盛りに、入力値と結果を示します。最終成績は加重平均なので、必ず平常点と期末試験の得点の間になり、期末試験の比重が大きいほどその得点に近づきます。",
  "final-grade.visual.alternative":
    "同じ数値を答えと計算手順にも示しているため、図を見なくても確認できます。",
  "final-grade.error.invalid-field": "数値を入力してください（例：82、87.5）。",
  "final-grade.error.invalid-domain":
    "成績は0以上、比重は0～100%にしてください。期末試験の得点を求めるときは0%より大きく、平常点を求めるときは100%未満にします。",
  "final-grade.error.output-overflow": "答えが対応範囲を超えています。",
  "final-grade.intro.title": "期末試験が成績に与える影響",
  "final-grade.intro.body":
    "科目の成績を、平常点と期末試験の加重平均として計算します。目標に必要な期末試験の得点、期末試験の得点から見込まれる最終成績、目標に必要な平常点を求められます。「現在の成績」は、期末試験を除いたすべての評価の平均です。",
  "final-grade.mistakes.title": "よくある間違い",
  "final-grade.mistakes.body":
    "期末試験の比重は、科目全体に占める割合で入力してください。未受験の期末試験を0点として含めた成績を「現在の成績」に使わないでください。必要な得点が100%を超える場合は加点が必要で、負の値なら0点でも目標に届きます。",
  "final-grade.limits.title": "前提と制限",
  "final-grade.limits.body":
    "成績と目標は0以上で、加点を考慮して100%を超える値も使えます。比重は0～100%で、期末試験の得点を求めるときは0%より大きく、平常点を求めるときは100%未満が必要です。100%超や0%未満の結果もそのまま表示します。「秀・優・良・可」などの評語、端数処理、得点調整の規則は仮定していません。",
  "final-grade.faq.q": "3つの計算例はどのようにつながっていますか？",
  "final-grade.faq.a":
    "平常点80%、期末試験の比重30%のとき、期末試験が90%なら最終成績は83%です。83%に届くには期末試験で90%が必要で、期末試験が90%なら、83%に必要な平常点は80%です。",
  "final-grade.sources.title": "出典",
  "final-grade.sources.body":
    "加重平均の計算：OpenStax Prealgebra 2e、https://openstax.org/details/books/prealgebra-2e 。比重、端数処理、得点調整はシラバスや学校の規定で決まります。この計算はそれらに代わるものではありません。",
} satisfies Record<keyof typeof en, string>;
