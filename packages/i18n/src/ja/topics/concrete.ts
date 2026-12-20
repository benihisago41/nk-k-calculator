import type { messages as en } from "../../topics/concrete";

export const messages = {
  "concrete.operation.slab": "スラブの体積",
  "concrete.field.length": "長さ",
  "concrete.field.width": "幅",
  "concrete.field.depth": "厚さ",
  "concrete.field.waste": "割増率",
  "concrete.unit.m": "メートル (m)",
  "concrete.unit.percent": "パーセント (%)",
  "concrete.answer.unit": "m³",
  "concrete.working.summary":
    "{length} m × {width} m × {depth} m = {reference} m³。割増率 {waste}% を加算: {reference} × (1 + {waste}/100) = {answer} m³。",
  "concrete.visual.caption": "スラブの体積と注文するコンクリート量",
  "concrete.visual.length": "長さ {value} m",
  "concrete.visual.width": "幅 {value} m",
  "concrete.visual.depth": "厚さ {value} m",
  "concrete.visual.net": "スラブの体積",
  "concrete.visual.allowance": "割増分 {waste}%",
  "concrete.visual.order": "注文量",
  "concrete.visual.summary":
    "長さ {length} m、幅 {width} m、厚さ {depth} m のスラブの体積は {reference} m³ です。割増率 {waste}% で {allowance} m³ を加え、{answer} m³ を注文します。",
  "concrete.visual.description":
    "図では見やすいように厚さを誇張しています。下に示す体積は正確です。割増分は不陸やロスに備える追加量で、スラブ本体には含まれません。",
  "concrete.visual.alternative":
    "スラブの体積、割増量、注文する合計量を図の横に数値で示しています。",
  "concrete.error.invalid-field":
    "正の数を入力してください。寸法は0より大きい必要があります。",
  "concrete.error.out-of-range":
    "寸法は1,000,000 m以下、割増率は0～100%で入力してください。",
  "concrete.error.output-overflow": "結果が大きすぎて表示できません。",
  "lesson.concrete.intro.title": "スラブに必要なコンクリート量",
  "lesson.concrete.intro.body":
    "直方体のスラブの体積は、面積に厚さを掛けて求めます。割増率を明示すると、その前提を隠さずに掘削面の不陸やロスに備える追加量を見積もれます。",
  "lesson.concrete.method.title": "スラブを測り、割増率を決める",
  "lesson.concrete.method.body":
    "長さ、幅、厚さをメートルで測ります。厚さがセンチメートルの場合はメートルに換算して入力してください。たとえば厚さ10 cmは0.1 mです。割増率は現場と納入業者に合わせて設定します。0%なら幾何学的な体積になります。",
  "lesson.concrete.formula": "V = L × W × D × (1 + a/100)",
  "lesson.concrete.variable.volume": "注文する体積 (m³)",
  "lesson.concrete.mistakes.title": "よくある間違い",
  "lesson.concrete.mistakes.body":
    "10 cmは0.1 mであり、10 mではありません。この体積計算で構造上必要な厚さや補強材を決めないでください。",
  "lesson.concrete.limits.title": "前提と適用範囲",
  "lesson.concrete.limits.body":
    "対象は直方体の中実スラブのみです。寸法は0より大きく1,000,000 m以下、割増率は0～100%です。基礎、空洞、鉄筋による体積の差、袋入り製品の練り上がり量、納入時の端数調整、構造設計は考慮しません。材料の概算に限ります。注文前に寸法、製品の説明、現場の要件を確認してください。",
  "lesson.concrete.faq.q": "生コンクリートの袋は何袋必要ですか？",
  "lesson.concrete.faq.a":
    "体積を1袋あたりの練り上がり量で割り、端数を切り上げます。練り上がり量は製品によって異なるため、この計算機では袋の規格を仮定せず体積を算出します。",
  "lesson.concrete.sources.title": "計算方法と参考情報",
  "lesson.concrete.sources.body":
    "直方体の体積（長さ×幅×厚さ）に、明示した割増率を加えて計算します。製品の練り上がり量と現場の割増率は、選定した納入業者に確認してください。標準的な製品量は仮定していません。",
  "lesson.concrete.example.1": "厚さ10 cm、5 m × 4 mのスラブ",
  "lesson.concrete.example.2": "割増なしの1 m立方体",
  "lesson.concrete.example.3": "小さな20 cm角の基礎パッド",
} satisfies Record<keyof typeof en, string>;
