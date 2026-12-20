import type { messages as en } from "../../topics/probability";

export const messages = {
  "probability.operation.complement": "Aが起こらない",
  "probability.operation.independent-both": "AかつB",
  "probability.operation.event-union": "AまたはB",
  "probability.field.first": "Aの確率",
  "probability.field.second": "Bの確率",
  "probability.field.intersection": "AとBが両方起こる確率",
  "probability.working.complement": "P(Aでない) = 1 − {first} = {answer}",
  "probability.working.independent-both":
    "P(AかつB) = {first} × {second} = {answer}",
  "probability.working.event-union":
    "P(AまたはB) = {first} + {second} − {intersection} = {answer}",
  "probability.result": "結果",
  "probability.error.invalid-field": "すべての欄に数値を入力してください。",
  "probability.error.invalid-domain":
    "確率は0～1にしてください。両方起こる確率は、AとBのどちらも超えず、A + B − 1以上でなければなりません。",
  "probability.error.output-overflow": "結果が対応範囲を超えています。",
  "probability.visual.event": "Aが起こる",
  "probability.visual.not-event": "Aが起こらない",
  "probability.visual.total": "すべての結果",
  "probability.visual.caption.complement":
    "結果は「A」か「Aでない」のどちらかなので、合計は1になる",
  "probability.visual.summary.complement":
    "合計1の棒を、Aの{first}とAでない{answer}に分けています。",
  "probability.visual.caption.independent-both":
    "独立な事象では、AとBの重なりが面積の積になる",
  "probability.visual.summary.independent-both":
    "1辺が1の正方形で、Aは幅の{first}、Bは高さの{second}を占めます。重なりは{answer}です。",
  "probability.visual.caption.event-union":
    "「AまたはB」は2つの円の内側全体で、重なりは1回だけ数える",
  "probability.visual.summary.event-union":
    "Aだけ{aOnly}、両方{both}、Bだけ{bOnly}です。AまたはBは合計{answer}、どちらでもないのは{neither}です。",
  "probability.visual.a": "A",
  "probability.visual.b": "B",
  "probability.visual.both": "両方",
  "probability.visual.a-only": "Aだけ",
  "probability.visual.b-only": "Bだけ",
  "probability.visual.neither": "どちらでもない",
  "probability.visual.note.independent-both":
    "面積は実際の比率で描いています。重なりがA × Bになるのは、事象が独立している場合だけです。",
  "probability.visual.note.event-union":
    "円は区分を示すもので、大きさは確率に比例しません。各区分の確率は数値で確認してください。",
  "probability.visual.description":
    "計算の種類ごとに図が変わります。AとAでない部分に分けた棒、重なりがA × Bになる正方形、各区分の確率を書いた2つの重なる円のいずれかです。",
  "probability.visual.alternative":
    "図に示した確率はすべて、同じ計算に基づいて文章でも示しています。",
  "lesson.probability.intro.title": "確率の使い方",
  "lesson.probability.intro.body":
    "確率は、0（起こらない）から1（必ず起こる）までの数です。2つの確率の組み合わせ方は事象どうしの関係で変わるため、状況に合う計算を選んでください。",
  "lesson.probability.meaning.title": "どの計算を選ぶか",
  "lesson.probability.meaning.body":
    "事象が起こらない確率には「Aが起こらない」を使います。「AかつB」は、一方が起こっても他方の確率が変わらない、独立した事象の場合にだけ使います。両方起こる確率もわかっている場合は「AまたはB」を使えます。",
  "lesson.probability.formula.complement": "P(Aでない) = 1 − P(A)",
  "lesson.probability.formula.independent-both": "P(AかつB) = P(A) × P(B)",
  "lesson.probability.formula.event-union":
    "P(AまたはB) = P(A) + P(B) − P(AかつB)",
  "lesson.probability.example.0": "5分の1で起こる事象が起こらない確率",
  "lesson.probability.example.1": "独立した2つの事象が両方起こる確率",
  "lesson.probability.example.2": "重なりを1回だけ数える",
  "lesson.probability.mistakes.title": "よくある間違い",
  "lesson.probability.mistakes.body":
    "2つの確率を足すだけでは、重なりを2回数えてしまいます。掛け算で両方起こる確率が求まるのは、独立な場合だけです。確率0.2は0.2%ではなく20%です。事象が独立かどうかは、この計算機では判定できません。",
  "lesson.probability.limits.title": "前提と制限",
  "lesson.probability.limits.body":
    "確率はすべて0～1の小数で入力します。「AまたはB」では、両方起こる確率がmax(0, A + B − 1)以上、min(A, B)以下でなければなりません。条件付き確率、確率分布、場合の数、入力値の不確かさは扱いません。入力は有効数字30桁まで保持し、計算は50桁で行います。丸めるのは表示する答えだけです。",
  "lesson.probability.sources.title": "出典",
  "lesson.probability.sources.body":
    "OpenStax Introductory Statistics 2e、確率の項目：https://openstax.org/details/books/introductory-statistics-2e",
  "lesson.probability.faq.q":
    "両方起こる確率が0～1でもエラーになるのはなぜですか？",
  "lesson.probability.faq.a":
    "両方起こる確率は、どちらか一方の確率を超えられません。また、「AまたはB」が1を超えないだけの大きさも必要です。両方の条件を確認しています。",
  "lesson.probability.variable.item1": "事象Aの確率",
  "lesson.probability.variable.item2": "事象Bの確率",
} satisfies Record<keyof typeof en, string>;
