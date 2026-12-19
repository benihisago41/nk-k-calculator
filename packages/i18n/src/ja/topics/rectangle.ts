import type { messages as en } from "../../topics/rectangle";
export const messages = {
  "rectangle.field.width": "幅",
  "rectangle.field.height": "高さ",
  "rectangle.operation.rectangle-area": "面積",
  "rectangle.working.rectangle-area":
    "A = w × h = {width} m × {height} m = {answer} m²",
  "rectangle.formula.rectangle-area": "A = w × h",
  "rectangle.example.rectangle-area": "縦3 m、横4 mの長方形の面積",
  "rectangle.operation.rectangle-perimeter": "周長",
  "rectangle.working.rectangle-perimeter":
    "P = 2(w + h) = 2 ×（{width} m + {height} m）= {answer} m",
  "rectangle.formula.rectangle-perimeter": "P = 2(w + h)",
  "rectangle.example.rectangle-perimeter": "縦3 m、横4 mの長方形の周長",
  "rectangle.operation.rectangle-diagonal": "対角線",
  "rectangle.working.rectangle-diagonal":
    "d = √(w² + h²) = √({width}² + {height}²) m = {answer} m",
  "rectangle.formula.rectangle-diagonal": "d = √(w² + h²)",
  "rectangle.example.rectangle-diagonal": "縦3 m、横4 mの長方形の対角線",
  "rectangle.unit.metre": "m",
  "rectangle.unit.square-metre": "m²",
  "rectangle.unit.cubic-metre": "m³",
  "rectangle.error.invalid-field": "有効な小数の寸法を入力してください。",
  "rectangle.error.nonpositive-dimension":
    "寸法は0より大きい値にしてください。",
  "rectangle.error.impossible-triangle":
    "最長辺は、他の2辺の合計より短くなければなりません。",
  "rectangle.error.output-overflow": "答えが対応範囲を超えています。",
  "rectangle.intro.title": "長方形の寸法計算",
  "rectangle.intro.body":
    "長方形の面積、周囲の長さ、または向かい合う頂点を結ぶ対角線を求めます。いずれの計算でも、直交する2辺の長さをメートルで入力します。",
  "rectangle.visual":
    "入力値の比率で長方形を描き、寸法線に幅と高さを示します。塗りつぶした領域、太い外枠、または頂点間の線が、それぞれ面積、周長、対角線を表します。",
  "rectangle.mistakes.title": "よくある間違い",
  "rectangle.mistakes.body":
    "面積はm²で表す平面の広さ、周長はmで表す境界の長さです。対角線は向かい合う頂点間を直線で結ぶ距離で、2辺に沿って進む距離とは異なります。傾いた平行四辺形にこれらの式を適用しないでください。",
  "rectangle.limits.title": "前提と制限",
  "rectangle.limits.body":
    "ユークリッド幾何学上の長方形で、4つの角は直角とします。幅と高さは正の値が必要です。面積と周長は積と和で計算し、対角線はw²+h²の平方根で求めます。有限の小数精度のため近似値です。入力値は有効数字30桁、256文字、調整後の指数の絶対値100までです。計算は途中で表示丸めせず有効数字50桁で行い、出力範囲超過は明示的にエラーとなります。近似値のテストでは絶対許容誤差1e-12と相対許容誤差1e-12を使用します。",
  "rectangle.faq.q": "3つの寸法はどのように関係しますか？",
  "rectangle.faq.a":
    "辺が3 mと4 mの場合、面積は12 m²、周長は14 m、対角線は5 mです。両方の辺を2倍にすると、面積は48 m²、周長は28 mになります。",
  "rectangle.sources.title": "出典",
  "rectangle.sources.body":
    "標準的なユークリッド幾何学の計算式：OpenStax Prealgebra 2e、計測と幾何の項目：https://openstax.org/details/books/prealgebra-2e 。計算例では独立した幾何学の恒等式を使用しています。",
  "rectangle.unit.field-metre": "メートル（m）",
  "rectangle.visual.caption.rectangle-area": "塗りつぶした領域が面積です",
  "rectangle.visual.caption.rectangle-perimeter": "太い外枠が周長です",
  "rectangle.visual.caption.rectangle-diagonal":
    "頂点から頂点への線が対角線です",
  "rectangle.visual.summary.rectangle-area":
    "幅{width}、高さ{height}の長方形の面積は{answer}です。",
  "rectangle.visual.summary.rectangle-perimeter":
    "幅{width}、高さ{height}の長方形の周長は{answer}です。",
  "rectangle.visual.summary.rectangle-diagonal":
    "幅{width}、高さ{height}の長方形の対角線は{answer}です。",
} satisfies Record<keyof typeof en, string>;
