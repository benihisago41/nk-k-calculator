import type { messages as en } from "../../topics/density";
export const messages = {
  "density.operation.density-si": "密度",
  "density.field.mass": "質量",
  "density.field.volume": "体積",
  "density.unit.kg": "キログラム (kg)",
  "density.unit.m3": "立方メートル (m³)",
  "density.unit.density-si": "kg/m³",
  "density.working.density-si": "{mass} kg ÷ {volume} m³ = {answer} kg/m³",
  "density.result": "密度",
  "density.error.invalid-field": "すべての欄に数値を入力してください。",
  "density.error.invalid-domain":
    "質量は0以上、体積は0より大きくしてください。",
  "density.error.output-overflow": "結果が対応範囲外です。",
  "density.visual.caption": "質量を体積で割り、水と比較",
  "density.visual.answer": "密度",
  "density.visual.summary":
    "体積 {volume} に質量 {mass} がある場合、密度は {answer} です。水の約 {water} と比較できます。",
  "density.visual.water": "水",
  "density.visual.sample": "入力した物質",
  "density.visual.sinks": "水より密度が高いため、固体は沈みます。",
  "density.visual.floats": "水より密度が低いため、固体は浮きます。",
  "density.visual.same": "水と同じ密度です。",
  "density.visual.description":
    "図には入力値を使った式を示し、結果を淡水の密度約1,000 kg/m³と並べた目盛り上に表示します。",
  "density.visual.alternative":
    "スクリーンリーダー向けに、質量、体積、密度、および比較対象となる水の密度を説明します。",
  "lesson.density.intro.title": "この計算でわかること",
  "lesson.density.intro.body":
    "密度は、1立方メートルあたりにどれだけの質量が詰まっているかを示します。同じ質量でも体積が小さいほど密度は高くなります。",
  "lesson.density.meaning.title": "値の入力方法",
  "lesson.density.meaning.body":
    "質量をキログラムで、体積を立方メートルで入力します。1リットル（0.001 m³）のアルミニウム塊の質量は2.7 kgなので、密度は2,700 kg/m³です。",
  "lesson.density.formula.density-si": "ρ = m / V",
  "lesson.density.variable.item0": "密度（キログラム毎立方メートル）",
  "lesson.density.variable.item1": "質量（キログラム）",
  "lesson.density.variable.item2": "体積（立方メートル）",
  "lesson.density.example.0": "2 m³に10 kg",
  "lesson.density.example.1": "1 m³に1,000 kg",
  "lesson.density.example.2": "体積3 m³、質量0の場合",
  "lesson.density.mistakes.title": "よくある間違い",
  "lesson.density.mistakes.body":
    "体積は立方メートルで入力します。1リットルは0.001 m³であり、1 m³ではありません。粉体、砂利、発泡材では隙間も体積に含まれるため、結果は固体材料そのものより低いかさ密度になります。",
  "lesson.density.limits.title": "適用範囲と前提",
  "lesson.density.limits.body":
    "入力はSI単位に固定されています。他の単位は計算前に換算してください。これは測定値が整合している場合の理想化された教科書上の関係であり、設計や安全評価ではありません。対応する10進範囲外の値は近似せずに拒否します。計算では入力の有効数字を最大30桁、内部値を最大50桁保持し、表示する答えのみを丸めます。",
  "lesson.density.sources.title": "出典",
  "lesson.density.sources.body":
    "OpenStax『University Physics Volume 1』力学: https://openstax.org/details/books/university-physics-volume-1",
  "lesson.density.faq.q": "別の単位を使うにはどうすればよいですか？",
  "lesson.density.faq.a":
    "まず質量をキログラムに、体積を立方メートルに換算します。リットルを1,000で割るとm³になります。g/cm³で答えを読む場合は、kg/m³の値を1,000で割ります。",
} satisfies Record<keyof typeof en, string>;
