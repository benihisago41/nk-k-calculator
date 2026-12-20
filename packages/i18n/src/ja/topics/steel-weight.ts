import type { messages as en } from "../../topics/steel-weight";

export const messages = {
  "steel-weight.operation.rebar": "異形棒鋼（鉄筋）",
  "steel-weight.operation.steel-plate": "鋼板",
  "steel-weight.operation.round-bar": "丸鋼",
  "steel-weight.operation.steel-pipe": "丸鋼管（パイプ）",
  "steel-weight.field.size": "呼び名",
  "steel-weight.field.length": "1本の長さ",
  "steel-weight.field.plateLength": "長さ",
  "steel-weight.field.thickness": "板厚",
  "steel-weight.field.width": "幅",
  "steel-weight.field.diameter": "外径",
  "steel-weight.field.wall": "肉厚",
  "steel-weight.field.quantity": "数量（本・枚）",
  "steel-weight.unit.mm": "ミリメートル（mm）",
  "steel-weight.unit.m": "メートル（m）",
  "steel-weight.size.d10": "D10",
  "steel-weight.size.d13": "D13",
  "steel-weight.size.d16": "D16",
  "steel-weight.size.d19": "D19",
  "steel-weight.size.d22": "D22",
  "steel-weight.size.d25": "D25",
  "steel-weight.size.d29": "D29",
  "steel-weight.size.d32": "D32",
  "steel-weight.size.d35": "D35",
  "steel-weight.size.d38": "D38",
  "steel-weight.size.d41": "D41",
  "steel-weight.size.d51": "D51",
  "steel-weight.answer.unit": "kg",
  "steel-weight.working.rebar":
    "{size} の単位質量は {unitMass} kg/m。{unitMass} × {length} m = 1本あたり {each} kg。× {quantity} 本 = {answer} kg。",
  "steel-weight.working.steel-plate":
    "{thickness} mm × 7.85 = {unitMass} kg/m²。{unitMass} ×（{width} mm × {plateLength} mm ÷ 1,000,000）= 1枚あたり {each} kg。× {quantity} 枚 = {answer} kg。",
  "steel-weight.working.round-bar":
    "π ÷ 4 × {diameter}² × 7.85 ÷ 1,000 = {unitMass} kg/m。× {length} m = 1本あたり {each} kg。× {quantity} 本 = {answer} kg。",
  "steel-weight.working.steel-pipe":
    "π × {wall} ×（{diameter} − {wall}）× 7.85 ÷ 1,000 = {unitMass} kg/m。× {length} m = 1本あたり {each} kg。× {quantity} 本 = {answer} kg。",
  "steel-weight.visual.caption": "1本（1枚）の重量と合計重量",
  "steel-weight.visual.unit-mass": "単位質量",
  "steel-weight.visual.per-metre": "{value} kg/m",
  "steel-weight.visual.per-square-metre": "{value} kg/m²",
  "steel-weight.visual.each": "1本・1枚あたり",
  "steel-weight.visual.pieces": "数量",
  "steel-weight.visual.total": "合計",
  "steel-weight.visual.tonnes": "トン換算",
  "steel-weight.visual.kilograms": "{value} kg",
  "steel-weight.visual.tonne-value": "{value} t",
  "steel-weight.visual.summary":
    "1本（1枚）の重量は {each}、数量 {quantity} の合計は {answer}（{tonnes}）です。単位質量は {unitMass} です。",
  "steel-weight.visual.description":
    "1本（1枚）の重量に数量を掛けて合計を求めます。単位質量とトン換算も下に示します。",
  "steel-weight.visual.alternative":
    "単位質量、1本（1枚）あたりの重量、数量、合計重量を数値で示しています。",
  "steel-weight.error.invalid-field":
    "正の数を入力してください。数量は整数にしてください。",
  "steel-weight.error.out-of-range":
    "寸法は0.001～100,000、数量は1～1,000,000で入力してください。",
  "steel-weight.error.wall-too-thick":
    "肉厚は外径の半分より小さくしてください。",
  "steel-weight.error.output-overflow": "結果が大きすぎて表示できません。",
  "lesson.steel-weight.intro.title": "鋼材の重量の求め方",
  "lesson.steel-weight.intro.body":
    "鋼材の重量は、体積に密度を掛けて求めます。鋼の密度は7.85 g/cm³として計算するので、厚さ1 mmの鋼板は1 m²あたり7.85 kgです。異形棒鋼には節があるため、円の断面ではなく、規格の表にある1 mあたりの単位質量を使います。",
  "lesson.steel-weight.method.title": "形を選び、寸法を入力する",
  "lesson.steel-weight.method.body":
    "異形棒鋼、鋼板、丸鋼、丸鋼管から形を選びます。断面の寸法はミリメートル、棒鋼と鋼管の長さはメートルで入力します。鋼板は、幅と長さの両方をミリメートルで入力してください。",
  "lesson.steel-weight.formula.rebar": "W = w × L × n",
  "lesson.steel-weight.formula.plate": "W = t × 7.85 × A × n",
  "lesson.steel-weight.formula.pipe":
    "W = π × t × (D − t) × 7.85 ÷ 1000 × L × n",
  "lesson.steel-weight.variable.mass": "合計重量（kg）",
  "lesson.steel-weight.variable.unit-mass": "単位質量（kg/m）",
  "lesson.steel-weight.variable.length": "1本の長さ（m）",
  "lesson.steel-weight.variable.thickness": "板厚・肉厚（mm）",
  "lesson.steel-weight.variable.area": "鋼板1枚の面積（m²）",
  "lesson.steel-weight.variable.diameter": "外径（mm）",
  "lesson.steel-weight.mistakes.title": "よくある間違い",
  "lesson.steel-weight.mistakes.body":
    "異形棒鋼の呼び名は、実測の直径ではありません。D13の公称直径は12.7 mmです。鋼管は内径ではなく外径を入力してください。メートルとミリメートルの取り違えにも注意してください。",
  "lesson.steel-weight.limits.title": "前提と適用範囲",
  "lesson.steel-weight.limits.body":
    "密度7.85 g/cm³の炭素鋼が対象です。ステンレス鋼、アルミニウム、めっき、塗装、継手の重ね、フック、孔、切断のロスは含みません。カタログの表は単位質量を丸めているため、合計が少し違うことがあります。概算用です。発注や揚重の前に、図面とメーカーの表で確認してください。",
  "lesson.steel-weight.faq.q": "H形鋼や山形鋼の重量も計算できますか？",
  "lesson.steel-weight.faq.a":
    "できません。形鋼は角に丸みがあるため、メーカーの表にある単位質量に、長さと本数を掛けて求めてください。",
  "lesson.steel-weight.sources.title": "計算方法と参考資料",
  "lesson.steel-weight.sources.body":
    "異形棒鋼の単位質量は、日本製鉄の建設資材の資料「鉄筋コンクリート用棒鋼 JIS G 3112」の値です：https://www.nipponsteel.com/product/construction/handbook/pdf/5-3.pdf 。鋼板、丸鋼、丸鋼管は、体積に密度7.85 g/cm³を掛けて求めます。上の例は、式を確かめるための独立した検証例です。",
  "lesson.steel-weight.example.1": "D13、長さ6 mの鉄筋100本",
  "lesson.steel-weight.example.2": "厚さ10 mm、1,000 mm × 2,000 mmの鋼板3枚",
  "lesson.steel-weight.example.3": "D22、長さ8.5 mの鉄筋24本",
} satisfies Record<keyof typeof en, string>;
