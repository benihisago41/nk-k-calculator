import type { messages as en } from "../../topics/triangle";
export const messages = {
  "triangle.field.base": "底辺",
  "triangle.field.height": "高さ",
  "triangle.operation.triangle-area": "面積",
  "triangle.working.triangle-area":
    "A = b × h ÷ 2 = {base} m × {height} m ÷ 2 = {answer} m²",
  "triangle.formula.triangle-area": "A = b × h ÷ 2",
  "triangle.example.triangle-area": "底辺3 m、高さ4 mの三角形の面積",
  "triangle.field.sideA": "辺a",
  "triangle.field.sideB": "辺b",
  "triangle.field.sideC": "辺c",
  "triangle.operation.triangle-perimeter": "周長",
  "triangle.working.triangle-perimeter":
    "P = a + b + c = {sideA} m + {sideB} m + {sideC} m = {answer} m",
  "triangle.formula.triangle-perimeter": "P = a + b + c",
  "triangle.example.triangle-perimeter": "辺の長さが3・4・5 mの三角形の周長",
  "triangle.field.area": "面積",
  "triangle.operation.triangle-altitude": "高さ",
  "triangle.working.triangle-altitude":
    "h = 2A ÷ b = 2 × {area} m² ÷ {base} m = {answer} m",
  "triangle.formula.triangle-altitude": "h = 2A ÷ b",
  "triangle.example.triangle-altitude": "面積6 m²、底辺3 mの三角形の高さ",
  "triangle.unit.metre": "m",
  "triangle.unit.square-metre": "m²",
  "triangle.unit.cubic-metre": "m³",
  "triangle.error.invalid-field": "有効な小数の寸法を入力してください。",
  "triangle.error.nonpositive-dimension": "寸法は0より大きい値にしてください。",
  "triangle.error.impossible-triangle":
    "最長辺は、他の2辺の合計より短くなければなりません。",
  "triangle.error.output-overflow": "答えが対応範囲を超えています。",
  "triangle.intro.title": "三角形の寸法計算",
  "triangle.intro.body":
    "手元にある値に応じて、底辺と垂直な高さから面積、3辺の長さから周長、または面積と底辺から高さを求めます。直角三角形を前提とした計算ではありません。",
  "triangle.visual":
    "入力値の比率で三角形を描きます。底辺と高さを寸法線で示し、破線の高さは底辺に直角に交わります。周長の計算では各辺に寸法を表示します。",
  "triangle.mistakes.title": "よくある間違い",
  "triangle.mistakes.body":
    "斜めの辺が高さになるとは限りません。高さは底辺と直角に交わり、鈍角三角形では三角形の外側に落ちることもあります。周長は3辺すべてを足した値で、底辺と高さだけからは求められません。",
  "triangle.limits.title": "前提と制限",
  "triangle.limits.body":
    "すべての寸法は正の値が必要です。高さの計算に使う面積の単位はm²、底辺と辺の単位はmです。周長には三角不等式を満たす3辺が必要です。底辺と高さから面積は求められますが、三角形や辺の長さを一意に特定するものではありません。入力値は有効数字30桁、256文字、調整後の指数の絶対値100までです。計算は途中で表示丸めせず有効数字50桁で行い、出力範囲超過は明示的にエラーとなります。近似値のテストでは絶対許容誤差1e-12と相対許容誤差1e-12を使用します。",
  "triangle.faq.q": "3つの計算はどのように関係しますか？",
  "triangle.faq.a":
    "底辺3 m、高さ4 mなら面積は6 m²です。面積6 m²、底辺3 mから高さ4 mが求まります。別の例として、辺が3 m、4 m、5 mの三角形の周長は12 mです。",
  "triangle.sources.title": "出典",
  "triangle.sources.body":
    "標準的なユークリッド幾何学の計算式：OpenStax Prealgebra 2e、計測と幾何の項目：https://openstax.org/details/books/prealgebra-2e 。計算例では独立した幾何学の恒等式を使用しています。",
  "triangle.unit.field-metre": "メートル（m）",
  "triangle.unit.field-square-metre": "平方メートル（m²）",
  "triangle.visual.caption.triangle-area": "塗りつぶした領域が面積です",
  "triangle.visual.caption.triangle-perimeter": "3辺の長さの合計が周長です",
  "triangle.visual.caption.triangle-altitude": "破線が底辺に対する高さです",
  "triangle.visual.summary.triangle-area":
    "底辺{base}、高さ{height}の三角形の面積は{answer}です。",
  "triangle.visual.summary.triangle-perimeter":
    "辺{sideA}、{sideB}、{sideC}の三角形の周長は{answer}です。",
  "triangle.visual.summary.triangle-altitude":
    "底辺{base}、面積{area}の三角形の高さは{answer}です。",
} satisfies Record<keyof typeof en, string>;
