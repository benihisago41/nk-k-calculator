import type { messages as en } from "../../topics/speed";
export const messages = {
  "speed.operation.speed-si": "平均速度",
  "speed.field.distance": "距離",
  "speed.field.time": "時間",
  "speed.unit.m": "メートル (m)",
  "speed.unit.s": "秒 (s)",
  "speed.unit.speed-si": "m/s",
  "speed.working.speed-si": "{distance} m ÷ {time} s = {answer} m/s",
  "speed.result": "平均速度",
  "speed.error.invalid-field": "すべての欄に数値を入力してください。",
  "speed.error.invalid-domain": "距離は0以上、時間は0より大きくしてください。",
  "speed.error.output-overflow": "結果が対応範囲外です。",
  "speed.visual.caption": "距離を時間で割る",
  "speed.visual.answer": "平均速度",
  "speed.visual.summary":
    "距離 {distance} を時間 {time} で進むと、平均速度は {answer} です。",
  "speed.visual.description":
    "図には入力値を使った式を示し、距離を時間で割ると平均速度になることを表しています。",
  "speed.visual.alternative":
    "スクリーンリーダー向けに、距離、時間、得られる平均速度をメートル毎秒で説明します。",
  "lesson.speed.intro.title": "この計算でわかること",
  "lesson.speed.intro.body":
    "平均速度は、移動した総距離を所要時間で割った値です。移動全体の値であり、特定の瞬間の速さではありません。",
  "lesson.speed.meaning.title": "値の入力方法",
  "lesson.speed.meaning.body":
    "距離をメートルで、経過時間を秒で入力します。時間は0より大きい必要があります。5 kmのランニングに25分かかった場合、距離は5,000 m、時間は1,500秒です。",
  "lesson.speed.formula.speed-si": "v = d / t",
  "lesson.speed.variable.item0": "平均速度（メートル毎秒）",
  "lesson.speed.variable.item1": "移動距離（メートル）",
  "lesson.speed.variable.item2": "経過時間（秒）",
  "lesson.speed.example.0": "10秒で120 m",
  "lesson.speed.example.1": "5秒間その場に立つ",
  "lesson.speed.example.2": "300秒で1,500 m",
  "lesson.speed.mistakes.title": "よくある間違い",
  "lesson.speed.mistakes.body":
    "直線距離ではなく実際に移動した経路の距離を使います。所要時間が異なる区間を含む移動全体の平均速度は、各区間の速度の単純平均とは異なります。計算前に分を秒へ、キロメートルをメートルへ換算してください。",
  "lesson.speed.limits.title": "適用範囲と前提",
  "lesson.speed.limits.body":
    "入力はSI単位に固定されています。他の単位は計算前に換算してください。これは測定値が整合している場合の理想化された教科書上の関係であり、設計や安全評価ではありません。対応する10進範囲外の値は近似せずに拒否します。計算では入力の有効数字を最大30桁、内部値を最大50桁保持し、表示する答えのみを丸めます。",
  "lesson.speed.sources.title": "出典",
  "lesson.speed.sources.body":
    "OpenStax『University Physics Volume 1』力学: https://openstax.org/details/books/university-physics-volume-1",
  "lesson.speed.faq.q": "別の単位を使うにはどうすればよいですか？",
  "lesson.speed.faq.a":
    "各入力値を表示されたSI単位に換算します。キロメートルに1,000を掛けるとメートル、分に60を掛けると秒になります。km/hで答えを読むにはm/sに3.6を掛けます。",
} satisfies Record<keyof typeof en, string>;
