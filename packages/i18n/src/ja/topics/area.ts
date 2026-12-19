import type { messages as en } from "../../topics/area";
export const messages = {
  "area.operation.rectangle": "長方形",
  "area.operation.triangle": "三角形",
  "area.operation.circle": "円",
  "area.field.width": "幅",
  "area.field.height": "高さ",
  "area.field.base": "底辺",
  "area.field.radius": "半径",
  "area.working.rectangle": "{width} m × {height} m = {answer} m²",
  "area.working.triangle": "{base} m × {height} m ÷ 2 = {answer} m²",
  "area.working.circle": "π × ({radius} m)² = {answer} m²",
  "area.visual.description":
    "選択した図形を入力した寸法の比率で描き、各寸法を寸法線で示します。塗られた部分が面積です。",
  "area.visual.alternative":
    "入力した寸法と面積は、答えと計算過程に表示されます。",
  "area.error.invalid-field": "有効な小数で寸法を入力してください。",
  "area.error.nonpositive-dimension": "すべての寸法を0より大きくしてください。",
  "area.error.output-overflow": "面積が対応範囲を超えています。",
  "area.unit.metre": "メートル（m）",
  "area.unit.square-metre": "平方メートル（m²）",
  "lesson.area.intro.title": "面積を測る",
  "lesson.area.intro.body":
    "面積は境界に囲まれた平面の広さです。各辺の寸法をメートルで入力すると、答えは平方メートル（m²）で表示されます。式は図形によって異なり、三角形の高さは底辺に垂直な長さです。",
  "lesson.area.formula.rectangle": "A = w × h",
  "lesson.area.formula.triangle": "A = b × h ÷ 2（h は b に垂直）",
  "lesson.area.formula.circle": "A = πr²",
  "lesson.area.variable.area": "平方メートル単位の面積",
  "lesson.area.variable.width": "メートル単位の長方形の幅",
  "lesson.area.variable.height": "メートル単位の垂直な高さ",
  "lesson.area.variable.base": "メートル単位の三角形の底辺",
  "lesson.area.variable.radius": "メートル単位の円の半径（中心から円周まで）",
  "lesson.area.example.rectangle": "縦3 m、横4 mの長方形",
  "lesson.area.example.triangle": "底辺3 m、高さ4 mの三角形",
  "lesson.area.example.circle": "半径1 mの円",
  "lesson.area.example.scaled-circle": "半径を2倍にすると面積は4倍",
  "lesson.area.mistakes.title": "よくある間違い",
  "lesson.area.mistakes.body":
    "三角形の斜辺を高さに使わないでください。高さは底辺と直角になる長さで、三角形の外側に垂線が伸びる場合もあります。円では直径ではなく半径を使います。直径が分かっている場合は2で割ってください。面積の単位は平方単位です。メートル（m）だけでは面積を表せません。",
  "lesson.area.limits.title": "前提と制限",
  "lesson.area.limits.body":
    "すべての寸法は正の有限な標準形式の小数で、共通上限は有効数字30桁、調整後の指数の絶対値100です。入力はメートルとして扱い、単位の推測や選択はできません。10進計算は有効数字50桁で行い、表示時まで丸めません。共通の出力範囲を超える答えは受け付けません。円の計算ではπを小数点以下50桁で打ち切るため、πを使う面積は近似値です。比較データの許容誤差は、相対誤差1e-12と基準スケールに対する絶対誤差1e-12です。",
  "lesson.area.faq.triangle.q":
    "三角形の高さが垂直でなければならないのはなぜですか？",
  "lesson.area.faq.triangle.a":
    "この式は、同じ底辺と垂直な高さを持つ平行四辺形の面積の半分です。斜辺が高さと等しくなるのは直角三角形の場合だけです。それ以外で斜辺を使うと面積を大きく見積もります。",
  "lesson.area.faq.circle.q": "円には半径と直径のどちらを入力しますか？",
  "lesson.area.faq.circle.a":
    "半径を入力します。半径は中心から円周までの距離で、面積の式ではその二乗を使います。直径は半径の2倍なので、入力前に換算してください。",
  "lesson.area.sources.title": "参考資料",
  "lesson.area.sources.body":
    "図形の測定と面積の式については、OpenStax Prealgebra 2e の測定・図形の項目を参照してください：https://openstax.org/details/books/prealgebra-2e。この教材の式の例は、独立した算術計算と標準的な幾何学の定義で照合しています。",
  "area.symbol.metre": "m",
  "area.symbol.square-metre": "m²",
  "area.visual.caption.rectangle": "塗られた部分が面積です",
  "area.visual.caption.triangle": "塗られた部分が面積です",
  "area.visual.caption.circle": "塗られた円盤が面積です",
  "area.visual.summary.rectangle":
    "幅 {width}、高さ {height} の長方形の面積は {answer} です。",
  "area.visual.summary.triangle":
    "底辺 {base}、高さ {height} の三角形の面積は {answer} です。",
  "area.visual.summary.circle": "半径 {radius} の円の面積は {answer} です。",
} satisfies Record<keyof typeof en, string>;
