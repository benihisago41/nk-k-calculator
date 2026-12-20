import type { messages as en } from "../../topics/test-score";

export const messages = {
  "test-score.operation.test-percentage": "正答率",
  "test-score.operation.test-missed": "不正解の数",
  "test-score.operation.test-needed": "必要な正解数",
  "test-score.field.correct": "正解数",
  "test-score.field.questions": "問題数",
  "test-score.field.target": "目標の正答率",
  "test-score.unit.pct": "パーセント（%）",
  "test-score.answer.percent": "%",
  "test-score.answer.missed": "問不正解",
  "test-score.answer.needed": "問正解",
  "test-score.working.test-percentage":
    "s = k ÷ n × 100 = {correct} ÷ {questions} × 100 = {answer}%",
  "test-score.working.test-missed":
    "m = n − k = {questions} − {correct} = {answer}",
  "test-score.working.test-needed":
    "k = ⌈T × n ÷ 100⌉ = ⌈{target} × {questions} ÷ 100⌉ = {answer}",
  "test-score.formula.test-percentage": "s = k ÷ n × 100",
  "test-score.formula.test-missed": "m = n − k",
  "test-score.formula.test-needed": "k = ⌈T × n ÷ 100⌉",
  "test-score.symbol.s": "正答率",
  "test-score.symbol.m": "不正解の数",
  "test-score.symbol.k-min": "目標に届く最少の正解数",
  "test-score.example.test-percentage": "20問中16問正解",
  "test-score.example.test-missed": "20問のうち16問正解したときの不正解",
  "test-score.example.test-needed": "20問で正答率80%を目指す",
  "test-score.visual.caption.test-percentage":
    "1マスが1問です。塗りつぶしたマスが正解を表します",
  "test-score.visual.caption.test-missed":
    "1マスが1問です。空のマスが不正解を表します",
  "test-score.visual.caption.test-needed":
    "1マスが1問です。塗りつぶした数だけ正解すると目標に届きます",
  "test-score.visual.summary.test-percentage":
    "{questions}問中{correct}問正解で、正答率は{answer}%です。",
  "test-score.visual.summary.test-missed":
    "{questions}問中{correct}問正解で、不正解は{answer}問です。",
  "test-score.visual.summary.test-needed":
    "{target}%に届くには、{questions}問中{answer}問以上の正解が必要です。",
  "test-score.visual.grid": "{total}問中{filled}問",
  "test-score.visual.correct": "正解",
  "test-score.visual.missed": "不正解{missed}問",
  "test-score.visual.needed": "{target}%に必要",
  "test-score.visual.lesson":
    "200問以下のテストでは、答えの下に1問を1マスとした図を表示します。塗りつぶしたマスは正解、または目標に届く最少の正解数です。",
  "test-score.visual.alternative":
    "同じ数値を答えと計算手順にも示しているため、図を見なくても確認できます。",
  "test-score.error.invalid-field": "整数を入力してください（例：20）。",
  "test-score.error.invalid-domain":
    "問題数は1～1,000,000、正解数は0から問題数まで、目標は0～100%にしてください。",
  "test-score.error.output-overflow": "答えが対応範囲を超えています。",
  "test-score.intro.title": "テストの正答率の計算方法",
  "test-score.intro.body":
    "正解数から正答率を求める、不正解の数を数える、目標に届く最少の正解数を求める、の3通りに対応します。どの問題も配点は同じで、正解か不正解のどちらかとします。",
  "test-score.mistakes.title": "よくある間違い",
  "test-score.mistakes.body":
    "必要な正解数は、四捨五入せずに切り上げます。目標が2つの正解数の間に入ることがあるためです。部分点、誤答の減点、問題ごとに配点が違うテストには、成績・得点計算を使ってください。",
  "test-score.limits.title": "前提と制限",
  "test-score.limits.body":
    "問題数は1～1,000,000です。正解数は0から問題数までの整数、目標は0～100%です。数は正確なまま扱い、計算手順の割合も丸めません。",
  "test-score.faq.q": "3つの計算例はどのようにつながっていますか？",
  "test-score.faq.a":
    "20問中16問正解は80%で、不正解は4問です。80%に届くには16問以上の正解が必要です。7問のテストで75%を目指す場合、5問では約71.4%なので6問の正解が必要です。",
  "test-score.sources.title": "出典",
  "test-score.sources.body":
    "割合の計算：OpenStax Prealgebra 2e、https://openstax.org/details/books/prealgebra-2e 。合格点や端数処理は、担当の先生や学校が決めます。この計算はそれらに代わるものではありません。",
} satisfies Record<keyof typeof en, string>;
