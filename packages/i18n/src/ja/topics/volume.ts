import type { messages as en } from "../../topics/volume";
export const messages = {
  "volume.operation.prism": "直方体",
  "volume.operation.cylinder": "円柱",
  "volume.operation.sphere": "球",
  "volume.field.width": "幅",
  "volume.field.height": "高さ",
  "volume.field.depth": "奥行き",
  "volume.field.radius": "半径",
  "volume.working.prism": "{width} m × {height} m × {depth} m = {answer} m³",
  "volume.working.cylinder": "π × ({radius} m)² × {height} m = {answer} m³",
  "volume.working.sphere": "4π × ({radius} m)³ ÷ 3 = {answer} m³",
  "volume.visual.description":
    "選択した立体を入力した寸法の比率で描き、各寸法を寸法線で示します。塗られた立体部分が体積です。",
  "volume.visual.alternative":
    "入力した寸法と体積は、答えと計算過程に表示されます。",
  "volume.error.invalid-field": "有効な小数で寸法を入力してください。",
  "volume.error.nonpositive-dimension":
    "すべての寸法を0より大きくしてください。",
  "volume.error.output-overflow": "体積が対応範囲を超えています。",
  "volume.unit.metre": "メートル（m）",
  "volume.unit.cubic-metre": "立方メートル（m³）",
  "lesson.volume.intro.title": "体積を測る",
  "lesson.volume.intro.body":
    "体積は立体に囲まれた空間の大きさです。すべての寸法をメートルで入力してください。答えは立方メートル（m³）で表示されます。この計算機では直方体、直円柱、球を計算できます。",
  "lesson.volume.formula.prism": "V = w × h × d",
  "lesson.volume.formula.cylinder": "V = πr²h",
  "lesson.volume.formula.sphere": "V = 4πr³ ÷ 3",
  "lesson.volume.variable.volume": "立方メートル単位の体積",
  "lesson.volume.variable.width": "メートル単位の直方体の幅",
  "lesson.volume.variable.height": "メートル単位の高さ",
  "lesson.volume.variable.depth": "メートル単位の直方体の奥行き",
  "lesson.volume.variable.radius":
    "メートル単位の半径（軸または中心から曲面まで）",
  "lesson.volume.example.prism": "幅2 m、高さ3 m、奥行き4 mの直方体",
  "lesson.volume.example.cylinder": "半径2 m、高さ3 mの円柱",
  "lesson.volume.example.sphere": "半径3 mの球",
  "lesson.volume.example.scaled-sphere": "球の半径を2倍にすると体積は8倍",
  "lesson.volume.mistakes.title": "よくある間違い",
  "lesson.volume.mistakes.body":
    "円柱や球には直径ではなく半径を使います。式では半径を二乗し、球ではさらに三乗します。直方体の奥行きを忘れないでください。単位をそろえ、センチメートルとメートルを混ぜる場合は先に換算してください。体積の単位は立方単位であり、平方単位ではありません。",
  "lesson.volume.limits.title": "前提と制限",
  "lesson.volume.limits.body":
    "必要な寸法はすべて正の有限値でなければなりません。入力は共通上限の有効数字30桁と調整後指数の範囲に従う標準形式の小数で、メートルとして扱います。計算エンジンは有効数字50桁を使い、表示前の中間積を丸めません。球と円柱の計算ではπを小数点以下50桁で打ち切るため、答えは近似値です。比較許容誤差は相対1e-12に基準スケールでの絶対誤差1e-12を加えた値です。共通出力範囲を超える結果は受け付けません。",
  "lesson.volume.faq.units.q": "答えが立方メートルになるのはなぜですか？",
  "lesson.volume.faq.units.a":
    "3つの長さを掛けると、単位も3回掛けられ、m × m × m = m³ となります。円形の断面を持つ立体では、断面積のm²に長さのmを掛けます。",
  "lesson.volume.faq.radius.q": "円柱の式で半径を二乗するのはなぜですか？",
  "lesson.volume.faq.radius.a":
    "円柱の体積は、円形の底面積 πr² に底面と垂直な高さを掛けたものです。半径は底面積を求めるために2回掛けられます。",
  "lesson.volume.sources.title": "参考資料",
  "lesson.volume.sources.body":
    "標準的な立体の体積の式と測定については、OpenStax Prealgebra 2e の測定・図形の項目を参照してください：https://openstax.org/details/books/prealgebra-2e。式は標準的な幾何学の恒等式で、例は独立に照合しています。",
  "volume.symbol.metre": "m",
  "volume.symbol.cubic-metre": "m³",
  "volume.visual.caption.prism": "塗られた箱形部分が体積です",
  "volume.visual.caption.cylinder": "塗られた立体部分が体積です",
  "volume.visual.caption.sphere": "塗られた立体部分が体積です",
  "volume.visual.summary.prism":
    "幅 {width}、高さ {height}、奥行き {depth} の直方体の体積は {answer} です。",
  "volume.visual.summary.cylinder":
    "半径 {radius}、高さ {height} の円柱の体積は {answer} です。",
  "volume.visual.summary.sphere": "半径 {radius} の球の体積は {answer} です。",
} satisfies Record<keyof typeof en, string>;
