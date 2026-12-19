import type { messages as en } from "../../topics/grade";

export const messages = {
  "grade.operation.grade-percent": "得点率",
  "grade.operation.grade-contribution": "成績への加算分",
  "grade.operation.grade-required-points": "目標に必要な点数",
  "grade.field.earned": "得点",
  "grade.field.possible": "満点",
  "grade.field.percentage": "得点率",
  "grade.field.weight": "科目全体に占める比重",
  "grade.field.target": "目標の得点率",
  "grade.unit.pts": "点",
  "grade.unit.pct": "パーセント（%）",
  "grade.answer.percent": "%",
  "grade.answer.points": "点",
  "grade.answer.course-points": "ポイント",
  "grade.working.grade-percent":
    "p = e ÷ t × 100 = {earned} ÷ {possible} × 100 = {answer}%",
  "grade.working.grade-contribution":
    "c = p × w ÷ 100 = {percentage} × {weight} ÷ 100 = {answer}ポイント",
  "grade.working.grade-required-points":
    "e = T × t ÷ 100 = {target} × {possible} ÷ 100 = {answer}点",
  "grade.formula.grade-percent": "p = e ÷ t × 100",
  "grade.formula.grade-contribution": "c = p × w ÷ 100",
  "grade.formula.grade-required-points": "e = T × t ÷ 100",
  "grade.symbol.p": "得点率",
  "grade.symbol.e": "得点",
  "grade.symbol.t": "満点",
  "grade.symbol.c": "科目の成績への加算分",
  "grade.symbol.T": "目標の得点率",
  "grade.example.grade-percent": "50点満点で40点",
  "grade.example.grade-contribution": "比重30%の評価で得点率80%",
  "grade.example.grade-required-points": "50点満点のテストで80%を目指す",
  "grade.visual.caption.grade-percent": "満点に対する得点",
  "grade.visual.caption.grade-contribution":
    "100点満点の科目成績に、この評価が加える分",
  "grade.visual.caption.grade-required-points": "満点に対して必要な点数",
  "grade.visual.caption.extra": "加点により満点を超えています",
  "grade.visual.summary.grade-percent":
    "{possible}点満点中{earned}点、失点は{remainder}点で、得点率は{answer}%です。",
  "grade.visual.summary.grade-contribution":
    "比重{weight}%の評価で{percentage}%を取ると、{answer}ポイントが加わります。この評価での失点は{remainder}ポイント、科目のほかの評価は{outside}ポイント分です。",
  "grade.visual.summary.grade-required-points":
    "{possible}点満点で{target}%に届くには{answer}点が必要です。失点の余裕は{remainder}点です。",
  "grade.visual.summary.extra":
    "加点が含まれるため、結果の{answer}は全体を超えています。",
  "grade.visual.total.points": "満点",
  "grade.visual.total.course": "科目の成績",
  "grade.visual.earned": "得点",
  "grade.visual.missed": "失点",
  "grade.visual.added": "この評価で加わる分",
  "grade.visual.lost": "この評価で失った分",
  "grade.visual.outside": "ほかの評価",
  "grade.visual.needed": "必要",
  "grade.visual.room": "余裕",
  "grade.visual.score": "得点率",
  "grade.visual.weight": "比重",
  "grade.visual.result": "結果",
  "grade.visual.lesson":
    "答えの下の棒で全体の内訳を示します。得点と失点、または1つの評価が科目の成績に加える分、失った分、ほかの評価で決まる分に分けて表します。",
  "grade.visual.alternative":
    "同じ数値を答えと計算手順にも示しているため、図を見なくても確認できます。",
  "grade.error.invalid-field": "数値を入力してください（例：42、87.5）。",
  "grade.error.invalid-domain":
    "得点は0以上、満点は0より大きい値、比重は0～100%にしてください。",
  "grade.error.output-overflow": "答えが対応範囲を超えています。",
  "grade.intro.title": "得点率と成績の計算方法",
  "grade.intro.body":
    "得点率は、得点を満点で割って100を掛けた値です。評価が科目の一部を占める場合、成績への加算分は得点率に比重を掛けて求めます。点数、得点率、比重は別の量なので、分けて扱います。",
  "grade.mistakes.title": "よくある間違い",
  "grade.mistakes.body":
    "50点満点の40点は、40%ではなく80%です。そのテストの比重が30%なら、成績に加わるのは80ポイントではなく24ポイントです。加算分は科目の成績の一部であり、成績そのものではありません。",
  "grade.limits.title": "前提と制限",
  "grade.limits.body":
    "加点を表すため、得点は満点を超えてもかまいません。上限は設けていません。満点は0より大きい値、比重は0～100%が必要です。評語の基準や端数処理は学校の規定によります。",
  "grade.faq.q": "3つの計算例はどのようにつながっていますか？",
  "grade.faq.a":
    "50点満点の40点は80%です。比重30%のテストで80%を取ると、科目の成績に24ポイント加わります。50点満点のテストで80%を目指すには40点が必要です。",
  "grade.sources.title": "出典",
  "grade.sources.body":
    "割合と加重平均の計算：OpenStax Prealgebra 2e、https://openstax.org/details/books/prealgebra-2e 。評価の基準、端数処理、比重は学校の規定で決まります。この計算はそれらに代わるものではありません。",
} satisfies Record<keyof typeof en, string>;
