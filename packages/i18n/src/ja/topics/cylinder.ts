import type { messages as en } from "../../topics/cylinder";

export const messages = {
  "cylinder.field.radius": "半径",
  "cylinder.field.height": "高さ",
  "cylinder.operation.cylinder-volume": "体積",
  "cylinder.working.cylinder-volume":
    "V = πr²h = π ×（{radius} m）² × {height} m = {answer} m³",
  "cylinder.formula.cylinder-volume": "V = πr²h",
  "cylinder.example.cylinder-volume": "半径2 m、高さ3 mの体積",
  "cylinder.operation.cylinder-surface": "表面積",
  "cylinder.working.cylinder-surface":
    "S = 2πr(r + h) = 2π × {radius} m ×（{radius} m + {height} m）= {answer} m²",
  "cylinder.formula.cylinder-surface": "S = 2πr(r + h)",
  "cylinder.example.cylinder-surface": "半径2 m、高さ3 mの表面積",
  "cylinder.operation.cylinder-lateral": "側面積",
  "cylinder.working.cylinder-lateral":
    "L = 2πrh = 2π × {radius} m × {height} m = {answer} m²",
  "cylinder.formula.cylinder-lateral": "L = 2πrh",
  "cylinder.example.cylinder-lateral": "半径2 m、高さ3 mの側面積",
  "cylinder.unit.metre": "m",
  "cylinder.unit.square-metre": "m²",
  "cylinder.unit.cubic-metre": "m³",
  "cylinder.error.invalid-field": "有効な小数の寸法を入力してください。",
  "cylinder.error.nonpositive-dimension": "寸法は0より大きい値にしてください。",
  "cylinder.error.impossible-triangle":
    "最長辺は、他の2辺の合計より短くなければなりません。",
  "cylinder.error.output-overflow": "答えが対応範囲を超えています。",
  "cylinder.intro.title": "円柱の寸法計算",
  "cylinder.intro.body":
    "直円柱の体積、上下の底面を含む表面積、または側面だけの面積を求めます。半径と、上下の底面の垂直距離をメートルで入力します。",
  "cylinder.visual":
    "入力した寸法の比率で円柱を描き、上面に半径、寸法線に高さを示します。塗りつぶしは、体積、外側の表面全体、または側面だけを表します。",
  "cylinder.mistakes.title": "よくある間違い",
  "cylinder.mistakes.body":
    "表面積は、側面に上下2つの底面を加えた面積です。ふたのない容器では面積が変わります。両方の底面を除く場合は側面積を選んでください。斜めに傾いた円柱には、この表面積の式は使えません。",
  "cylinder.limits.title": "前提と制限",
  "cylinder.limits.body":
    "半径と垂直高さが正の直円柱を対象とします。体積πr²h、表面積2πr(r+h)、側面積2πrhはいずれも有限桁のπを使うため、近似値として表示します。材料の厚みやロスは含みません。入力値は有効数字30桁、256文字、調整後の指数の絶対値100までです。計算は途中で表示丸めせず有効数字50桁で行い、出力範囲超過は明示的にエラーとなります。近似値のテストでは絶対許容誤差1e-12と相対許容誤差1e-12を使用します。",
  "cylinder.faq.q": "3つの寸法はどのように関係しますか？",
  "cylinder.faq.a":
    "半径2 m、高さ3 mの場合、体積は12π m³、側面積は12π m²、表面積は20π m²です。差の8π m²が上下2つの底面に当たります。",
  "cylinder.sources.title": "出典",
  "cylinder.sources.body":
    "標準的なユークリッド幾何学の計算式：OpenStax Prealgebra 2e、計測と幾何の項目：https://openstax.org/details/books/prealgebra-2e 。計算例では独立した幾何学の恒等式を使用しています。",
  "cylinder.unit.field-metre": "メートル（m）",
  "cylinder.visual.caption.cylinder-volume": "塗りつぶした立体が体積です",
  "cylinder.visual.caption.cylinder-surface":
    "輪郭で示した側面と上下の底面が表面積です",
  "cylinder.visual.caption.cylinder-lateral":
    "側面だけを数え、上下の底面は含みません",
  "cylinder.visual.summary.cylinder-volume":
    "半径{radius}、高さ{height}の円柱の体積は{answer}です。",
  "cylinder.visual.summary.cylinder-surface":
    "半径{radius}、高さ{height}の円柱の表面積は{answer}です。",
  "cylinder.visual.summary.cylinder-lateral":
    "半径{radius}、高さ{height}の円柱の側面積は{answer}です。",
} satisfies Record<keyof typeof en, string>;
