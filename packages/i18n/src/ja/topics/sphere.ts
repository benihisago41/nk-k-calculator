import type { messages as en } from "../../topics/sphere";

export const messages = {
  "sphere.field.radius": "半径",
  "sphere.operation.sphere-volume": "体積",
  "sphere.working.sphere-volume":
    "V = 4πr³ ÷ 3 = 4π ×（{radius} m）³ ÷ 3 = {answer} m³",
  "sphere.formula.sphere-volume": "V = 4πr³ ÷ 3",
  "sphere.example.sphere-volume": "半径3 mの球の体積",
  "sphere.operation.sphere-surface": "表面積",
  "sphere.working.sphere-surface":
    "S = 4πr² = 4π ×（{radius} m）² = {answer} m²",
  "sphere.formula.sphere-surface": "S = 4πr²",
  "sphere.example.sphere-surface": "半径3 mの球の表面積",
  "sphere.operation.sphere-diameter": "直径",
  "sphere.working.sphere-diameter": "d = 2r = 2 × {radius} m = {answer} m",
  "sphere.formula.sphere-diameter": "d = 2r",
  "sphere.example.sphere-diameter": "半径3 mの球の直径",
  "sphere.unit.metre": "m",
  "sphere.unit.square-metre": "m²",
  "sphere.unit.cubic-metre": "m³",
  "sphere.error.invalid-field": "有効な小数の寸法を入力してください。",
  "sphere.error.nonpositive-dimension": "寸法は0より大きい値にしてください。",
  "sphere.error.impossible-triangle":
    "最長辺は、他の2辺の合計より短くなければなりません。",
  "sphere.error.output-overflow": "答えが対応範囲を超えています。",
  "sphere.intro.title": "球の寸法計算",
  "sphere.intro.body":
    "半径から、球の体積、外側の表面積、または直径を求めます。立体の内部を表す体積と、曲面の広さを表す表面積は区別して扱います。",
  "sphere.visual":
    "球の中心から赤道に沿って半径を示します。塗りつぶした立体、太い輪郭線、中心を通る線が、それぞれ体積、表面積、直径を表します。",
  "sphere.mistakes.title": "よくある間違い",
  "sphere.mistakes.body":
    "球には平らな底面がないため、円柱の高さや円の面積を表面積として使うことはできません。直径は中心を通って球を横切る長さ、半径は中心から表面までの長さです。",
  "sphere.limits.title": "前提と制限",
  "sphere.limits.body":
    "半径が正の、ユークリッド幾何学上の正確な球とします。体積4πr³/3と表面積4πr²は有限桁の近似値です。直径2rにはπを使いません。壁の厚みや中空の内部は考慮しません。入力値は有効数字30桁、256文字、調整後の指数の絶対値100までです。計算は途中で表示丸めせず有効数字50桁で行い、出力範囲超過は明示的にエラーとなります。近似値のテストでは絶対許容誤差1e-12と相対許容誤差1e-12を使用します。",
  "sphere.faq.q": "3つの寸法はどのように関係しますか？",
  "sphere.faq.a":
    "半径3 mの場合、体積は36π m³、表面積は36π m²です。この半径では係数が一致しますが、量の種類と単位は異なります。直径は6 mです。",
  "sphere.sources.title": "出典",
  "sphere.sources.body":
    "標準的なユークリッド幾何学の計算式：OpenStax Prealgebra 2e、計測と幾何の項目：https://openstax.org/details/books/prealgebra-2e 。計算例では独立した幾何学の恒等式を使用しています。",
  "sphere.unit.field-metre": "メートル（m）",
  "sphere.visual.caption.sphere-volume": "塗りつぶした立体が体積です",
  "sphere.visual.caption.sphere-surface":
    "太い輪郭線が外側の表面全体を表します",
  "sphere.visual.caption.sphere-diameter": "中心を通る線が直径です",
  "sphere.visual.summary.sphere-volume":
    "半径{radius}の球の体積は{answer}です。",
  "sphere.visual.summary.sphere-surface":
    "半径{radius}の球の表面積は{answer}です。",
  "sphere.visual.summary.sphere-diameter":
    "半径{radius}の球の直径は{answer}です。",
} satisfies Record<keyof typeof en, string>;
