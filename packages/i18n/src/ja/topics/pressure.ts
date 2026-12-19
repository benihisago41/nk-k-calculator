import type { messages as en } from "../../topics/pressure";
export const messages = {
  "pressure.operation.pressure-si": "圧力",
  "pressure.field.force": "力",
  "pressure.field.area": "面積",
  "pressure.unit.n": "ニュートン (N)",
  "pressure.unit.m2": "平方メートル (m²)",
  "pressure.unit.pressure-si": "Pa",
  "pressure.working.pressure-si": "{force} N ÷ {area} m² = {answer} Pa",
  "pressure.result": "圧力",
  "pressure.error.invalid-field": "すべての欄に数値を入力してください。",
  "pressure.error.invalid-domain": "力は0以上、面積は0より大きくしてください。",
  "pressure.error.output-overflow": "結果が対応範囲外です。",
  "pressure.visual.caption": "接触面積に分散する力",
  "pressure.visual.answer": "圧力",
  "pressure.visual.summary":
    "力 {force} が面積 {area} に分散すると、平均圧力は {answer} になります。",
  "pressure.visual.description":
    "図には入力値を使った式を示し、接触面に均等に作用する力を描いています。",
  "pressure.visual.alternative":
    "スクリーンリーダー向けに、力、面積、得られる平均圧力をパスカル単位で説明します。",
  "lesson.pressure.intro.title": "この計算でわかること",
  "lesson.pressure.intro.body":
    "圧力は、面に垂直に作用する力を、その力が分散する面積で割った値です。1パスカルは1平方メートルあたり1ニュートンです。",
  "lesson.pressure.meaning.title": "値の入力方法",
  "lesson.pressure.meaning.body":
    "面に垂直に作用する力をニュートンで、接触面積を平方メートルで入力します。体重に相当する力が約700 Nの人が、靴底0.05 m²で立つと、床にかかる圧力は14,000 Paです。",
  "lesson.pressure.formula.pressure-si": "p = F / A",
  "lesson.pressure.variable.item0": "平均圧力（パスカル）",
  "lesson.pressure.variable.item1": "面に垂直に作用する力（ニュートン）",
  "lesson.pressure.variable.item2": "接触面積（平方メートル）",
  "lesson.pressure.example.0": "2 m²に100 N",
  "lesson.pressure.example.1": "0.5 m²に1,000 N",
  "lesson.pressure.example.2": "3 m²に力が作用しない場合",
  "lesson.pressure.mistakes.title": "よくある間違い",
  "lesson.pressure.mistakes.body":
    "面積は平方メートルで入力してください。1 cm²は0.0001 m²です。面に垂直に作用する力の成分だけを使います。結果は平均値です。実際の接触面では局所的にかなり高い圧力が生じることがあります。",
  "lesson.pressure.limits.title": "適用範囲と前提",
  "lesson.pressure.limits.body":
    "入力はSI単位に固定されています。他の単位は計算前に換算してください。これは測定値が整合している場合の理想化された教科書上の関係であり、設計や安全評価ではありません。対応する10進範囲外の値は近似せずに拒否します。計算では入力の有効数字を最大30桁、内部値を最大50桁保持し、表示する答えのみを丸めます。",
  "lesson.pressure.sources.title": "出典",
  "lesson.pressure.sources.body":
    "OpenStax『University Physics Volume 1』力学: https://openstax.org/details/books/university-physics-volume-1",
  "lesson.pressure.faq.q": "別の単位を使うにはどうすればよいですか？",
  "lesson.pressure.faq.a":
    "まず力をニュートンに、面積を平方メートルに換算します。質量1 kgの物体に働く重力は約9.81 Nです。キロパスカルは答えを1,000で、barは100,000で割って求めます。",
} satisfies Record<keyof typeof en, string>;
