import type { messages as en } from "../../topics/roofing";
export const messages = {
  "roofing.operation.roof-area": "屋根の表面積",
  "roofing.field.length": "建物の長さ",
  "roofing.field.width": "建物の幅",
  "roofing.field.rise": "立ち上がり",
  "roofing.field.run": "水平距離",
  "roofing.field.waste": "割増率",
  "roofing.unit.m": "メートル (m)",
  "roofing.unit.percent": "パーセント (%)",
  "roofing.answer.unit": "m²",
  "roofing.working.summary":
    "建物の平面面積 {length} m × {width} m = {reference} m²。勾配係数 √(1 + ({rise}/{run})²) = {factor} のため、傾斜面積は {sloped} m² です。割増率 {waste}% を加えると {answer} m² です。",
  "roofing.visual.caption": "勾配、勾配係数、屋根面積",
  "roofing.visual.rise": "立ち上がり {value}",
  "roofing.visual.run": "水平距離 {value}",
  "roofing.visual.factor": "勾配係数 × {value}",
  "roofing.visual.footprint": "平面面積",
  "roofing.visual.sloped": "傾斜面積",
  "roofing.visual.order": "割増率 {waste}% 込み",
  "roofing.visual.summary":
    "勾配が {run} に対して {rise} の場合、傾斜面の長さは水平距離の {factor} 倍です。平面面積 {reference} m² は屋根面積 {sloped} m² となり、割増率 {waste}% を加えると {answer} m² です。",
  "roofing.visual.description":
    "断面図は切妻の片側を示しています。傾斜辺は勾配係数の分だけ水平距離より長く、屋根面積も平面面積より大きくなります。",
  "roofing.visual.alternative":
    "立ち上がり、水平距離、勾配係数、平面面積、傾斜面積、割増分込みの面積を図中に数値で示しています。",
  "roofing.error.invalid-field":
    "数値を入力してください。平面寸法と水平距離は0より大きく、立ち上がりは0以上にしてください。",
  "roofing.error.out-of-range":
    "値は1,000,000以下、割増率は0～100%で入力してください。",
  "roofing.error.output-overflow": "結果が大きすぎて表示できません。",
  "lesson.roofing.intro.title": "単純な勾配屋根の面積",
  "lesson.roofing.intro.body":
    "勾配のある屋根の面積は水平投影面積より大きくなります。勾配係数を使うと、勾配が一定の単純な屋根について、投影面積を表面積に換算できます。",
  "lesson.roofing.method.title": "平面寸法と勾配を測る",
  "lesson.roofing.method.body":
    "屋根で覆う軒の出を含めて水平投影寸法を測ります。勾配は立ち上がりと水平距離を同じ単位で入力します。比率は単位に依存しないため、6寸勾配は6と10のように入力できます。",
  "lesson.roofing.formula": "S = L × W × √(1 + (r/R)²) × (1 + a/100)",
  "lesson.roofing.variable.surface": "屋根の表面積 (m²)",
  "lesson.roofing.mistakes.title": "よくある間違い",
  "lesson.roofing.mistakes.body":
    "垂木の傾斜長さを平面寸法の幅として入力しないでください。勾配が異なる部分に同じ勾配係数を適用しないでください。",
  "lesson.roofing.limits.title": "前提と適用範囲",
  "lesson.roofing.limits.body":
    "勾配が一定で、水平投影面が長方形の単純な屋根が対象です。寸法と立ち上がり・水平距離は1,000,000以下、水平距離は正の数、立ち上がりは0以上、割増率は0～100%です。谷、ドーマー、隅棟、貫通部、固定仕様は別途検討が必要です。材料の概算に限ります。注文前に寸法、製品の説明、現場の要件を確認してください。",
  "lesson.roofing.faq.q": "垂木寸法や屋根荷重も計算しますか？",
  "lesson.roofing.faq.a":
    "いいえ。表面積のみを見積もります。構造強度、積雪荷重、風荷重、作業時の安全、施工要件は適切な専門家による評価が必要です。",
  "lesson.roofing.sources.title": "計算方法と参考情報",
  "lesson.roofing.sources.body":
    "ピタゴラスの定理より、立ち上がり r、水平距離 R の斜面は水平距離の √(1 + (r/R)²) 倍の長さです。勾配が一定の屋根の面積は平面面積にこの係数を掛けて求めます。材料の割増率は製品と施工業者に確認してください。",
  "lesson.roofing.example.1": "割増なしの平面屋根",
  "lesson.roofing.example.2": "平面寸法10 m × 8 m、勾配3:4",
  "lesson.roofing.example.3": "同じ勾配で割増率10%",
} satisfies Record<keyof typeof en, string>;
