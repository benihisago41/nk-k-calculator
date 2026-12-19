import type { messages as en } from "../../topics/tile";
export const messages = {
  "tile.operation.tiles": "購入するタイル数",
  "tile.field.area": "施工面積",
  "tile.field.tileWidth": "タイル幅",
  "tile.field.tileHeight": "タイル高さ",
  "tile.field.waste": "切りしろの割増率",
  "tile.unit.m2": "平方メートル (m²)",
  "tile.unit.cm": "センチメートル (cm)",
  "tile.unit.percent": "パーセント (%)",
  "tile.answer.one": "枚",
  "tile.answer.other": "枚",
  "tile.working.summary":
    "タイル1枚は {tileWidth} cm × {tileHeight} cm です。{area} m² × 10,000 cm²/m² × (1 + {waste}/100) ÷ タイル表面積を計算し、切り上げると {answer} 枚です。",
  "tile.visual.caption": "必要数を整数枚に切り上げ",
  "tile.visual.count": "必要数 {exact} 枚 → 購入数 {answer} 枚",
  "tile.visual.label": "1マスはタイル1枚",
  "tile.visual.needed": "必要枚数",
  "tile.visual.buy": "購入枚数",
  "tile.visual.summary":
    "施工面積 {area} m² に割増率 {waste}% を加えると、面積 {tileArea} cm² のタイルが {exact} 枚必要です。整数枚で {answer} 枚を購入します。",
  "tile.visual.description":
    "塗りつぶしたマスはタイル全体、途中まで塗られたマスは最後のタイルのうち必要な割合を表します。目地幅や割付による切断は計算に含まれません。",
  "tile.visual.alternative":
    "切り上げ前の正確な枚数と、購入する整数枚数をグリッドの下に数値で示しています。",
  "tile.error.invalid-field":
    "正の数を入力してください。面積とタイル寸法は0より大きい必要があります。",
  "tile.error.out-of-range":
    "寸法は1,000,000以下、割増率は0～100%で入力してください。",
  "tile.error.output-overflow": "結果が大きすぎて表示できません。",
  "lesson.tile.intro.title": "寸法からタイル枚数を計算",
  "lesson.tile.intro.body":
    "タイル寸法をセンチメートルで入力すると、タイル1枚の面積は平方センチメートルになります。施工面積の単位をそろえ、必要枚数を切り上げることで購入枚数の目安を算出します。",
  "lesson.tile.method.title": "施工面とタイル1枚を測る",
  "lesson.tile.method.body":
    "正味の施工面積を平方メートルで、タイル表面の寸法をセンチメートルで入力します。切断、破損、予備分の割増率を設定してください。10%は一般的な初期目安です。",
  "lesson.tile.formula": "N = ⌈A × 10000 × (1 + a/100) ÷ (w × h)⌉",
  "lesson.tile.variable.tiles": "購入するタイル数（整数）",
  "lesson.tile.mistakes.title": "よくある間違い",
  "lesson.tile.mistakes.body":
    "ミリメートルとセンチメートルを混同しないでください。この計算ではタイルを隙間なく敷き詰める前提です。目地や割付によって実際の枚数は変わります。",
  "lesson.tile.limits.title": "前提と適用範囲",
  "lesson.tile.limits.body":
    "対象は均一な長方形タイルです。寸法と面積は正の数で1,000,000以下、割増率は0～100%です。割増率を適用した後に枚数を切り上げます。割付、目地幅、端部の切断、1箱あたりの枚数は推定しません。材料の概算に限ります。注文前に寸法、製品の説明、現場の要件を確認してください。",
  "lesson.tile.faq.q": "目地幅は含まれていますか？",
  "lesson.tile.faq.a":
    "いいえ。施工面積をタイル表面積で割って算出します。より正確な枚数には、選定した目地幅を含めた詳細な割付が必要です。",
  "lesson.tile.sources.title": "計算方法と参考情報",
  "lesson.tile.sources.body":
    "平方メートルを平方センチメートルに換算（×10,000）し、明示した割増率を加えてタイル1枚の表面積で割り、最後に一度だけ切り上げます。箱単位と割増率は選定した製品に基づいてください。",
  "lesson.tile.example.1": "10 m²に50 cm角タイルを使用",
  "lesson.tile.example.2": "1 m²に25 cm角タイルを使用",
  "lesson.tile.example.3": "端数を切り上げる枚数計算",
} satisfies Record<keyof typeof en, string>;
