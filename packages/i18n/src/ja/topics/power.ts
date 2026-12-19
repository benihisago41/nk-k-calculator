import type { messages as en } from "../../topics/power";
export const messages = {
  "power.operation.power-si": "平均電力",
  "power.field.energy": "エネルギー",
  "power.field.time": "時間",
  "power.unit.j": "ジュール (J)",
  "power.unit.s": "秒 (s)",
  "power.unit.power-si": "W",
  "power.working.power-si": "{energy} J ÷ {time} s = {answer} W",
  "power.result": "平均電力",
  "power.error.invalid-field": "すべての欄に数値を入力してください。",
  "power.error.invalid-domain": "時間は0より大きくしてください。",
  "power.error.output-overflow": "結果が対応範囲外です。",
  "power.visual.caption": "エネルギーを時間で割る",
  "power.visual.answer": "平均電力",
  "power.visual.summary":
    "{energy} のエネルギーを {time} で移動させる場合、平均電力は {answer} です。",
  "power.visual.description":
    "図には入力値を使った式を示し、エネルギーを時間で割ると平均電力になることを表しています。",
  "power.visual.alternative":
    "スクリーンリーダー向けに、エネルギー、時間、得られる平均電力をワット単位で説明します。",
  "lesson.power.intro.title": "この計算でわかること",
  "lesson.power.intro.body":
    "電力は、エネルギーが移動する速さです。1ワットは1秒あたり1ジュールを表すため、同じエネルギーをより短時間で供給すると電力は大きくなります。",
  "lesson.power.meaning.title": "値の入力方法",
  "lesson.power.meaning.body":
    "エネルギーをジュールで、時間を秒で入力します。3分（180秒）で360,000 Jを消費する電気ケトルの電力は2,000 Wです。外へ出るエネルギーを負として数える場合、エネルギーは負になり、電力も同じ符号になります。",
  "lesson.power.formula.power-si": "P = E / t",
  "lesson.power.variable.item0": "平均電力（ワット）",
  "lesson.power.variable.item1": "移動したエネルギー（ジュール）",
  "lesson.power.variable.item2": "経過時間（秒）",
  "lesson.power.example.0": "10秒で1,000 J",
  "lesson.power.example.1": "3秒間で60 Jを放出",
  "lesson.power.example.2": "5秒間にエネルギー移動なし",
  "lesson.power.mistakes.title": "よくある間違い",
  "lesson.power.mistakes.body":
    "エネルギーと電力は異なります。ジュールは量、ワットは移動の速さを表します。全区間の平均値では瞬間的なピークはわかりません。キロワット時は電力ではなくエネルギーで、1 kWhは3,600,000 Jです。",
  "lesson.power.limits.title": "適用範囲と前提",
  "lesson.power.limits.body":
    "入力はSI単位に固定されています。他の単位は計算前に換算してください。これは測定値が整合している場合の理想化された教科書上の関係であり、設計や安全評価ではありません。対応する10進範囲外の値は近似せずに拒否します。計算では入力の有効数字を最大30桁、内部値を最大50桁保持し、表示する答えのみを丸めます。",
  "lesson.power.sources.title": "出典",
  "lesson.power.sources.body":
    "OpenStax『University Physics Volume 1』力学: https://openstax.org/details/books/university-physics-volume-1",
  "lesson.power.faq.q": "別の単位を使うにはどうすればよいですか？",
  "lesson.power.faq.a":
    "まずエネルギーをジュールに、時間を秒に換算します。1 kWhは3,600,000 J、1分は60秒です。キロワットで答えを読むには1,000で割ります。",
} satisfies Record<keyof typeof en, string>;
