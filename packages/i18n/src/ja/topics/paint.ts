import type { messages as en } from "../../topics/paint";

export const messages = {
  "paint.operation.litres": "塗料の必要量",
  "paint.field.area": "壁の面積",
  "paint.field.coats": "塗り回数",
  "paint.field.coverage": "塗布面積",
  "paint.field.waste": "割増率",
  "paint.unit.m2": "平方メートル (m²)",
  "paint.unit.coverage": "1リットルあたりの塗布面積 (m²/L)",
  "paint.unit.percent": "パーセント (%)",
  "paint.answer.unit": "L",
  "paint.working.summary":
    "{area} m² × {coats} 回 ÷ {coverage} m²/L = {reference} L。割増率 {waste}% を加算: {reference} × (1 + {waste}/100) = {answer} L。",
  "paint.visual.caption": "塗料の必要量の内訳",
  "paint.visual.painted": "{area} m² × {coats} 回塗り",
  "paint.visual.coverage": "塗布面積",
  "paint.visual.area-value": "{value} m²",
  "paint.visual.coverage-value": "{value} m²/L",
  "paint.visual.factor": "割増率 {waste}%",
  "paint.visual.result": "購入する塗料",
  "paint.visual.summary":
    "{area} m²を{coats}回塗ると、塗装面積は{painted} m²です。1リットルあたり{coverage} m²塗れるため、必要量は{reference} Lです。割増率 {waste}% を加えて、{answer} Lを購入します。",
  "paint.visual.description":
    "製品ラベルの塗布面積は、平滑で下塗り済みの面に1回塗りした場合の値です。購入できる缶の容量に合わせて、必要量を切り上げてください。",
  "paint.visual.alternative":
    "塗装面積、塗布率、割増率、塗料の必要量を図中に数値で示しています。",
  "paint.error.invalid-field":
    "正の数を入力してください。面積と塗布面積は0より大きい必要があります。",
  "paint.error.out-of-range":
    "塗り回数は1～100回、面積と塗布面積は1,000,000以下、割増率は0～100%で入力してください。",
  "paint.error.output-overflow": "結果が大きすぎて表示できません。",
  "lesson.paint.intro.title": "塗料の必要量を見積もる",
  "lesson.paint.intro.body":
    "塗料の量は、塗装面積、塗り回数、製品の塗布面積によって決まります。塗布面積を自分で入力することで、使用予定の塗料に基づいた見積もりになります。",
  "lesson.paint.method.title": "壁を測り、製品ラベルを確認する",
  "lesson.paint.method.body":
    "ドアや窓を差し引いた、実際に塗る面積を使います。製品ラベルで塗布面積（多くの場合、1リットルあたり10～14 m²）を確認し、塗り回数を入力してから、必要な割増率を明示します。",
  "lesson.paint.formula": "P = A × n ÷ c × (1 + a/100)",
  "lesson.paint.variable.paint": "購入する塗料 (L)",
  "lesson.paint.mistakes.title": "よくある間違い",
  "lesson.paint.mistakes.body":
    "塗布面積は通常、1回塗りの場合の値です。塗り回数を2倍にすると必要量も2倍になります。塗布面積が2倍になるわけではありません。粗い面や吸い込みの多い面では、ラベルの目安より多く使う場合があります。",
  "lesson.paint.limits.title": "前提と適用範囲",
  "lesson.paint.limits.body":
    "面積と塗布面積は各単位で0より大きく1,000,000以下、塗り回数は1～100の整数、割増率は0～100%です。リットル数は、販売されている容器容量に合わせて端数を調整する前の概算です。下地処理、プライマーの選択、乾燥時間は考慮しません。材料の概算に限ります。注文前に寸法、製品の説明、現場の要件を確認してください。",
  "lesson.paint.faq.q": "缶の容量に合わせて切り上げますか？",
  "lesson.paint.faq.a":
    "購入時は切り上げてください。計算したリットル数を選んだ容器の容量で割り、端数を切り上げます。製品が塗装面に適していることも確認してください。",
  "lesson.paint.sources.title": "計算方法と参考情報",
  "lesson.paint.sources.body":
    "面積に塗り回数を掛けて塗装面積を求め、製品ラベルの塗布面積で割ってリットル数を算出し、明示した割増率を加えます。塗布面積は選定した製品の値を使用します。標準値は仮定していません。",
  "lesson.paint.example.1": "40 m²を2回塗る",
  "lesson.paint.example.2": "12 m²の壁を1回塗る",
  "lesson.paint.example.3": "30 m²を5%割増で3回塗る",
} satisfies Record<keyof typeof en, string>;
