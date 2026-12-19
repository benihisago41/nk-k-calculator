import type { messages as en } from "../../topics/force";
export const messages = {
  "force.operation.force-si": "合力",
  "force.field.mass": "質量",
  "force.field.acceleration": "加速度",
  "force.unit.kg": "キログラム (kg)",
  "force.unit.mps2": "メートル毎秒毎秒 (m/s²)",
  "force.unit.force-si": "N",
  "force.working.force-si": "{mass} kg × {acceleration} m/s² = {answer} N",
  "force.result": "合力",
  "force.error.invalid-field": "すべての欄に数値を入力してください。",
  "force.error.invalid-domain": "質量は0より大きくしてください。",
  "force.error.output-overflow": "結果が対応範囲外です。",
  "force.visual.caption": "質量と加速度の積を、必要な力として図示",
  "force.visual.answer": "合力",
  "force.visual.summary":
    "質量 {mass} を加速度 {acceleration} で加速するには、合力 {answer} が必要です。",
  "force.visual.description":
    "図には入力値を使ったニュートンの第2法則を示し、加速度の方向に向く合力の矢印と質量を描いています。",
  "force.visual.alternative":
    "スクリーンリーダー向けに、質量、加速度、得られる合力をニュートン単位で説明します。",
  "lesson.force.intro.title": "この計算でわかること",
  "lesson.force.intro.body":
    "ニュートンの第2法則は、物体に働く合力と質量、加速度の関係を示します。F = m × a。質量が一定で、加速していない基準系から見る物体に適用されます。",
  "lesson.force.meaning.title": "値の入力方法",
  "lesson.force.meaning.body":
    "質量をキログラムで、1方向の加速度をメートル毎秒毎秒で入力します。負の加速度（減速、または反対方向への加速）は負の力になります。質量1,200 kgの車を2.5 m/s²で加速するには3,000 Nが必要です。",
  "lesson.force.formula.force-si": "F = m × a",
  "lesson.force.variable.item0": "合力（ニュートン）",
  "lesson.force.variable.item1": "質量（キログラム）",
  "lesson.force.variable.item2": "加速度（メートル毎秒毎秒）",
  "lesson.force.example.0": "10 kgを2 m/s²で加速",
  "lesson.force.example.1": "3 kgを−4 m/s²で減速",
  "lesson.force.example.2": "5 kgで等速運動",
  "lesson.force.mistakes.title": "よくある間違い",
  "lesson.force.mistakes.body":
    "質量と重量は異なります。重量も力の一種です。結果は合力、つまり作用するすべての力の合計であり、単独の押す力や引く力ではありません。加速度が0なら力が釣り合っているのであり、力が存在しないという意味ではありません。",
  "lesson.force.limits.title": "適用範囲と前提",
  "lesson.force.limits.body":
    "入力はSI単位に固定されています。他の単位は計算前に換算してください。これは測定値が整合している場合の理想化された教科書上の関係であり、設計や安全評価ではありません。対応する10進範囲外の値は近似せずに拒否します。計算では入力の有効数字を最大30桁、内部値を最大50桁保持し、表示する答えのみを丸めます。",
  "lesson.force.sources.title": "出典",
  "lesson.force.sources.body":
    "OpenStax『University Physics Volume 1』力学: https://openstax.org/details/books/university-physics-volume-1",
  "lesson.force.faq.q": "別の単位を使うにはどうすればよいですか？",
  "lesson.force.faq.a":
    "まず質量をキログラムに、加速度をm/s²に換算します。1ポンドは約0.4536 kg、重力加速度1 gは約9.81 m/s²です。",
} satisfies Record<keyof typeof en, string>;
