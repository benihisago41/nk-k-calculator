import type { messages as en } from "../../topics/energy";
export const messages = {
  "energy.operation.energy-si": "運動エネルギー",
  "energy.field.mass": "質量",
  "energy.field.speed": "速度",
  "energy.unit.kg": "キログラム (kg)",
  "energy.unit.mps": "メートル毎秒 (m/s)",
  "energy.unit.energy-si": "J",
  "energy.working.energy-si": "{mass} kg × ({speed} m/s)² ÷ 2 = {answer} J",
  "energy.result": "運動エネルギー",
  "energy.error.invalid-field": "すべての欄に数値を入力してください。",
  "energy.error.invalid-domain":
    "質量は0より大きく、速度は0以上にしてください。",
  "energy.error.output-overflow": "結果が対応範囲外です。",
  "energy.visual.caption": "入力した運動エネルギーと、速度を2倍にした場合",
  "energy.visual.answer": "運動エネルギー",
  "energy.visual.summary":
    "質量 {mass} が速度 {speed} で動くと、運動エネルギーは {answer} です。同じ質量が速度 {doubledSpeed} で動くと {doubledEnergy} になります。",
  "energy.visual.squared": "({value})²",
  "energy.visual.at": "速度 {speed} の場合",
  "energy.visual.doubled-speed": "速度2倍",
  "energy.visual.doubled-energy": "速度2倍の場合のエネルギー",
  "energy.visual.doubled-note":
    "同じ質量で速度を2倍にすると、エネルギーは4倍になります。",
  "energy.visual.description":
    "図には入力値を使った式を示し、入力した速度でのエネルギーと、同じ質量が2倍の速度で動く場合のエネルギーを比較します。",
  "energy.visual.alternative":
    "スクリーンリーダー向けに、質量、速度、運動エネルギー、速度2倍の場合のエネルギーを説明します。",
  "lesson.energy.intro.title": "この計算でわかること",
  "lesson.energy.intro.body":
    "運動エネルギーは、物体が運動していることによって持つエネルギーです。速度を2乗するため、速度を2倍にするとエネルギーは4倍になります。",
  "lesson.energy.meaning.title": "値の入力方法",
  "lesson.energy.meaning.body":
    "質量をキログラムで、速度をメートル毎秒で入力します。質量1,500 kgの車が20 m/s（72 km/h）で走ると、運動エネルギーは300,000 Jです。",
  "lesson.energy.formula.energy-si": "Eₖ = m × v² / 2",
  "lesson.energy.variable.item0": "運動エネルギー（ジュール）",
  "lesson.energy.variable.item1": "質量（キログラム）",
  "lesson.energy.variable.item2": "速度（メートル毎秒）",
  "lesson.energy.example.0": "2 kgの物体が3 m/sで運動",
  "lesson.energy.example.1": "静止している10 kgの物体",
  "lesson.energy.example.2": "4 kgの物体が5 m/sで運動",
  "lesson.energy.mistakes.title": "よくある間違い",
  "lesson.energy.mistakes.body":
    "2乗するのは質量ではなく速度です。計算前にkm/hをm/sに換算します（3.6で割る）。値は速度を測定する基準系によって異なります。",
  "lesson.energy.limits.title": "適用範囲と前提",
  "lesson.energy.limits.body":
    "入力はSI単位に固定されています。他の単位は計算前に換算してください。これは測定値が整合している場合の理想化された教科書上の関係であり、設計や安全評価ではありません。対応する10進範囲外の値は近似せずに拒否します。計算では入力の有効数字を最大30桁、内部値を最大50桁保持し、表示する答えのみを丸めます。",
  "lesson.energy.sources.title": "出典",
  "lesson.energy.sources.body":
    "OpenStax『University Physics Volume 1』力学: https://openstax.org/details/books/university-physics-volume-1",
  "lesson.energy.faq.q": "別の単位を使うにはどうすればよいですか？",
  "lesson.energy.faq.a":
    "まず質量をキログラムに、速度をメートル毎秒に換算します。km/hを3.6で割るとm/sになります。答えはジュールです。キロジュールにするには1,000で割ります。",
} satisfies Record<keyof typeof en, string>;
