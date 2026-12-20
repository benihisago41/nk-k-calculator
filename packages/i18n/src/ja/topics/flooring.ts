import type { messages as en } from "../../topics/flooring";
export const messages = {
  "flooring.operation.packs": "購入する梱包数",
  "flooring.field.length": "部屋の長さ",
  "flooring.field.width": "部屋の幅",
  "flooring.field.packArea": "1梱包あたりの面積",
  "flooring.field.waste": "切りしろの割増率",
  "flooring.unit.m": "メートル (m)",
  "flooring.unit.m2": "平方メートル (m²)",
  "flooring.unit.percent": "パーセント (%)",
  "flooring.answer.one": "梱包",
  "flooring.answer.other": "梱包",
  "flooring.working.summary":
    "部屋の面積 {length} m × {width} m = {reference} m²。割増率 {waste}% を加え、1梱包あたり {packArea} m² で割って梱包単位に切り上げると、購入数は {answer} 梱包です。",
  "flooring.visual.caption": "必要数を梱包単位に切り上げ",
  "flooring.visual.count": "必要数 {exact} 梱包 → 購入数 {answer}",
  "flooring.visual.label": "1マスは1梱包分",
  "flooring.visual.needed": "必要な梱包数",
  "flooring.visual.buy": "購入する梱包数",
  "flooring.visual.summary":
    "部屋は {reference} m²、割増分を含めると {needed} m² です。{packArea} m²入りの梱包が {exact} 個分必要なので、整数単位で {answer} 梱包を購入します。",
  "flooring.visual.description":
    "塗りつぶしたマスは使い切る梱包、途中まで塗られたマスは最後の梱包のうち必要な割合を示します。残りは余剰です。",
  "flooring.visual.alternative":
    "切り上げ前の梱包数と購入する整数梱包数を、グリッドの下に数値で示しています。",
  "flooring.error.invalid-field":
    "正の数を入力してください。寸法と梱包面積は0より大きい必要があります。",
  "flooring.error.out-of-range":
    "寸法は1,000,000以下、割増率は0～100%で入力してください。",
  "flooring.error.output-overflow": "結果が大きすぎて表示できません。",
  "lesson.flooring.intro.title": "購入する床材の梱包数",
  "lesson.flooring.intro.body":
    "床材は通常、梱包単位で購入します。部屋の面積に切りしろ分を加えた値が1梱包の施工面積で割り切れない場合、購入数を切り上げます。",
  "lesson.flooring.method.title": "部屋を測り、梱包の表示を確認",
  "lesson.flooring.method.body":
    "部屋の長方形の寸法をメートルで入力し、1梱包あたりの施工面積を確認します。割増率は割付とメーカーの案内を参考に設定してください。直貼りでは5～10%が一般的な目安で、斜め張りやヘリンボーン張りではさらに必要になる場合があります。",
  "lesson.flooring.formula": "N = ⌈L × W × (1 + a/100) ÷ p⌉",
  "lesson.flooring.variable.packs": "購入する梱包数（整数）",
  "lesson.flooring.mistakes.title": "よくある間違い",
  "lesson.flooring.mistakes.body":
    "梱包数を計算する前に部屋の面積を丸めないでください。斜め張り、不整形な部屋、予備材の有無によって、適切な割増率は変わります。",
  "lesson.flooring.limits.title": "前提と適用範囲",
  "lesson.flooring.limits.body":
    "対象は長方形の部屋1室です。寸法と梱包面積は正の数で1,000,000以下、割増率は0～100%です。結果は必ず整数梱包数に切り上げます。製品の適合性、伸縮目地、下地の構造は判定しません。材料の概算に限ります。注文前に寸法、製品の説明、現場の要件を確認してください。",
  "lesson.flooring.faq.q": "余りが割増率を超えることがあるのはなぜですか？",
  "lesson.flooring.faq.a":
    "まず割増率を適用し、その後、梱包単位に切り上げるためです。梱包を端数では購入できないので、切り上げによってさらに余りが生じる場合があります。",
  "lesson.flooring.sources.title": "計算方法と参考情報",
  "lesson.flooring.sources.body":
    "長方形の面積に明示した割増率を適用し、1梱包の施工面積で割った後、最後に一度だけ切り上げます。梱包面積と切りしろの割増率は選定した製品に基づいてください。標準的な梱包サイズは仮定していません。",
  "lesson.flooring.example.1": "20 m²を2 m²入りの梱包で施工",
  "lesson.flooring.example.2": "端数の梱包数を切り上げ",
  "lesson.flooring.example.3": "切りしろを見込む小さな部屋",
} satisfies Record<keyof typeof en, string>;
