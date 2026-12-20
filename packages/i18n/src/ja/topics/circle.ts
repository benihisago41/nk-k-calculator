import type { messages as en } from "../../topics/circle";
export const messages = {
  "circle.field.radius": "半径",
  "circle.operation.circle-area": "面積",
  "circle.working.circle-area": "A = πr² = π ×（{radius} m）² = {answer} m²",
  "circle.formula.circle-area": "A = πr²",
  "circle.example.circle-area": "半径1 mの円の面積",
  "circle.operation.circle-circumference": "円周",
  "circle.working.circle-circumference":
    "C = 2πr = 2π × {radius} m = {answer} m",
  "circle.formula.circle-circumference": "C = 2πr",
  "circle.example.circle-circumference": "半径1 mの円周",
  "circle.operation.circle-diameter": "直径",
  "circle.working.circle-diameter": "d = 2r = 2 × {radius} m = {answer} m",
  "circle.formula.circle-diameter": "d = 2r",
  "circle.example.circle-diameter": "半径1 mの円の直径",
  "circle.unit.metre": "m",
  "circle.unit.square-metre": "m²",
  "circle.unit.cubic-metre": "m³",
  "circle.error.invalid-field": "有効な小数の寸法を入力してください。",
  "circle.error.nonpositive-dimension": "寸法は0より大きい値にしてください。",
  "circle.error.impossible-triangle":
    "最長辺は、他の2辺の合計より短くなければなりません。",
  "circle.error.output-overflow": "答えが対応範囲を超えています。",
  "circle.intro.title": "円の寸法計算",
  "circle.intro.body":
    "円の半径から、内部の面積、円周の長さ、または直径を求めます。半径は中心から円周までの距離です。入力する長さの単位はすべてメートルです。",
  "circle.visual":
    "円の中心から半径を示します。塗りつぶした円盤、太い円周線、または中心を通る線が、それぞれ面積、円周、直径を表します。",
  "circle.mistakes.title": "よくある間違い",
  "circle.mistakes.body":
    "直径は半径の2倍です。半径欄に直径を入力すると、面積は計算結果の4倍になります。円周はmで表す長さ、面積はm²で表す領域です。",
  "circle.limits.title": "前提と制限",
  "circle.limits.body":
    "図形はユークリッド幾何学上の正確な円とします。半径は正の値が必要です。直径は2r、面積はπr²、円周は2πrで求めます。πは内部で有限桁の値として表現されるため、面積と円周は近似値です。入力値は有効数字30桁、256文字、調整後の指数の絶対値100までです。計算は途中で表示丸めせず有効数字50桁で行い、出力範囲超過は明示的にエラーとなります。近似値のテストでは絶対許容誤差1e-12と相対許容誤差1e-12を使用します。",
  "circle.faq.q": "3つの寸法はどのように関係しますか？",
  "circle.faq.a":
    "半径1 mの場合、面積はπ m²、円周は2π m、直径は2 mです。半径を2倍にすると、面積は4倍、円周は2倍になります。",
  "circle.sources.title": "出典",
  "circle.sources.body":
    "標準的なユークリッド幾何学の計算式：OpenStax Prealgebra 2e、計測と幾何の項目：https://openstax.org/details/books/prealgebra-2e 。計算例では独立した幾何学の恒等式を使用しています。",
  "circle.unit.field-metre": "メートル（m）",
  "circle.visual.caption.circle-area": "塗りつぶした円盤が面積です",
  "circle.visual.caption.circle-circumference": "太い円周線が円周です",
  "circle.visual.caption.circle-diameter": "中心を通る線が直径です",
  "circle.visual.summary.circle-area": "半径{radius}の円の面積は{answer}です。",
  "circle.visual.summary.circle-circumference":
    "半径{radius}の円周は{answer}です。",
  "circle.visual.summary.circle-diameter":
    "半径{radius}の円の直径は{answer}です。",
} satisfies Record<keyof typeof en, string>;
