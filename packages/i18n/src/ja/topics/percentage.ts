import type { messages as en } from "../../topics/percentage";
export const messages = {
  "percentage.operation.ofValue": "数値の割合を求める",
  "percentage.operation.ratio": "一方の数値が他方の何％かを求める",
  "percentage.field.value": "数値",
  "percentage.field.percentage": "割合",
  "percentage.field.part": "部分",
  "percentage.field.whole": "全体",
  "percentage.working.ofValue": "{first} の {second}% = {answer}",
  "percentage.working.ratio": "{first} ÷ {second} × 100 = {answer}%",
  "percentage.visual.description":
    "円環は、割合を円全体に対する比率として示します。数値に適用する割合、または全体に占める部分の割合を表します。",
  "percentage.visual.alternative":
    "塗られた弧は100%に対する割合です。100%を超える場合は円環全体が塗られ、その旨が示されます。答えが負の場合は文章で示されます。",
  "percentage.visual.caption.ofValue": "数値に対する割合",
  "percentage.visual.caption.ratio": "全体に対する部分の割合",
  "percentage.visual.label.ofValue": "{value} の {rate}%",
  "percentage.visual.label.ratio": "{whole} のうち {part}",
  "percentage.visual.summary.ofValue":
    "{rate}%まで塗られた円環は、{value} の {rate}%が {answer} であることを示します。",
  "percentage.visual.summary.ratio":
    "{answer}%まで塗られた円環は、{whole} のうち {part} が {answer}%であることを示します。",
  "percentage.visual.outside":
    "割合が100%を超えるため円環は全体が塗られています。答えは基準となる数値より大きくなります。",
  "percentage.visual.negative":
    "答えは負の数です。円環は大きさを示し、符号は答えに表示されます。",
  "percentage.error.invalid-field": "有効な小数を入力してください。",
  "percentage.error.zero-denominator": "全体に0は指定できません。",
  "percentage.error.output-overflow": "答えが対応範囲を超えています。",
  "lesson.percentage.intro.title": "パーセントとは？",
  "lesson.percentage.intro.body":
    "パーセントは「100あたり」を意味します。割合は基準を100とした比率で、単位そのものではなく、数量を比べる方法です。この計算機では、指定した割合を数値に適用する計算と、0以外の全体に占める部分の割合を求める計算ができます。",
  "lesson.percentage.meaning.title": "数値に合った計算を選ぶ",
  "lesson.percentage.meaning.body":
    "基準となる数値と割合が分かっている場合は「数値の割合」を使います。たとえば価格の15%引き額を求める場合です。部分と全体が分かっていて、それらを比べたい場合は「全体に対する部分の割合」を使います。部分と全体は同じ単位にし、基準となる全体を入れてください。入れ替えると答えが変わります。",
  "lesson.percentage.formula.ofValue": "R = V × p ÷ 100",
  "lesson.percentage.formula.ratio": "p = A ÷ B × 100%",
  "lesson.percentage.variable.value": "基準となる数値",
  "lesson.percentage.variable.rate": "割合",
  "lesson.percentage.variable.result": "基準となる数値と同じ単位の結果",
  "lesson.percentage.variable.part": "比べる部分",
  "lesson.percentage.variable.whole": "0以外の基準となる全体",
  "unit.percent": "パーセント（%）",
  "lesson.percentage.example.discount": "80の15%引き額",
  "lesson.percentage.example.negative": "負の数の125%",
  "lesson.percentage.example.ratio": "24のうち18",
  "lesson.percentage.example.small": "小さな数値の2.5%",
  "lesson.percentage.mistakes.title": "よくある間違い",
  "lesson.percentage.mistakes.body":
    "100で2回割らないでください。最初の式で割合を100で割るのは1回だけです。比率を求める計算では、部分を全体で割ってから100を掛けます。割合としての増減額と、増減後の合計を混同しないでください。全体が0の場合、比率は定義できないため、無限大ではなく入力エラーになります。",
  "lesson.percentage.limits.title": "前提と数値の制限",
  "lesson.percentage.limits.body":
    "入力できるのは最大30桁の有効数字を持つ符号付き有限小数です。編集可能な標準形式の値では桁区切りや指数表記を使えません。地域別の小数点入力は入力時に標準化されます。割合や数値は負でも、100%を超えてもかまいません。内部計算は有効数字50桁で行い、表示時まで丸めません。対応する10進指数の範囲を超える結果は受け付けません。これは算術計算であり、税、値引き、金銭精算の規則を示すものではありません。",
  "lesson.percentage.faq.over100.q": "割合が100%を超えることはありますか？",
  "lesson.percentage.faq.over100.a":
    "あります。比べる量が基準より大きい場合や、100%を超える割合を適用する場合を意味します。0〜100%に制限していません。",
  "lesson.percentage.faq.zero.q": "全体を0にできないのはなぜですか？",
  "lesson.percentage.faq.zero.a":
    "A ÷ 0 は定義されないため、全体が0の場合、部分の割合を有限の数で表せません。もう一方の計算では、0の割合を求めることができます。",
  "lesson.percentage.faq.negative.q": "答えが負の場合、何を意味しますか？",
  "lesson.percentage.faq.negative.a":
    "符号は、入力された数値や割合の符号に従います。符号付きの量を表す場合があります。基準の取り方が別途決まる「負の増減率」とは異なります。",
  "lesson.percentage.sources.title": "出典と関連トピック",
  "lesson.percentage.sources.body":
    "式は基本的な比率の恒等式です。詳しくは OpenStax『Prealgebra 2e』6.3節「Solve General Applications of Percent」を参照してください：https://openstax.org/books/prealgebra-2e/pages/6-3-solve-general-applications-of-percent。上記の例はこのサイトで作成し、独立した算術データで確認しています。",
} satisfies Record<keyof typeof en, string>;
