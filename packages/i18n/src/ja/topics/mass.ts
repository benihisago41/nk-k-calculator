import type { messages as en } from "../../topics/mass";
export const messages = {
  "mass.operation.convert": "質量を換算",
  "mass.field.value": "数値",
  "mass.field.source": "換算元",
  "mass.field.target": "換算先",
  "mass.working.convert": "{value} {source} = {answer} {target}",
  "mass.unit.mg": "ミリグラム (mg)",
  "mass.unit.g": "グラム (g)",
  "mass.unit.kg": "キログラム (kg)",
  "mass.unit.oz": "オンス (oz)",
  "mass.unit.lb": "ポンド (lb)",
  "mass.symbol.mg": "mg",
  "mass.symbol.g": "g",
  "mass.symbol.kg": "kg",
  "mass.symbol.oz": "oz",
  "mass.symbol.lb": "lb",
  "mass.visual.caption": "2つのはかりで同じ質量を表示",
  "mass.visual.summary":
    "目盛りをそろえた2つの尺度です。上の尺度の {value} {source} の位置は、下の尺度の {answer} {target} に対応します。",
  "mass.visual.factor": "1 {source} = {factor} {target}",
  "mass.visual.description":
    "マーカーは換算元の単位で入力した質量を示します。下の尺度は換算先の単位で表示され、マーカー位置の読みが答えです。",
  "mass.visual.alternative":
    "答えと計算手順に、両方の値と単位記号を示しています。",
  "mass.error.invalid-field":
    "12や0.5のような数値を入力し、両方の単位を選んでください。",
  "mass.error.incompatible-units": "質量の単位を2つ選んでください。",
  "mass.error.below-absolute-zero":
    "絶対零度（0 K、−273.15 °C、−459.67 °F）より低い温度です。",
  "mass.error.output-overflow": "結果が大きすぎるか小さすぎて表示できません。",
  "mass.intro.title": "ポンド、オンス、キログラム",
  "mass.intro.body":
    "メートル法の質量と、日常の台所用・体重計で使われる常衡ポンド・オンスを換算します。日常会話では重さと呼ぶことがありますが、ここでの計算は同じです。",
  "mass.formula": "y = x × k",
  "mass.variable.x": "換算元単位での値",
  "mass.variable.k":
    "換算係数：換算元1単位あたりのキログラム数 ÷ 換算先1単位あたりのキログラム数",
  "mass.variable.y": "換算先単位での値",
  "mass.limits.title": "定義と適用範囲",
  "mass.limits.body":
    "1ポンドは正確に0.45359237 kg、1オンスは正確に1/16ポンド（28.349523125 g）です。貴金属に使われるトロイオンスは扱いません。結果は有効数字6桁で表示しますが、計算では全桁を保持します。",
  "mass.mistakes.title": "よくある間違い",
  "mass.mistakes.body":
    "液量オンスは体積の単位で、質量ではないため換算できません。同じ1ポンドでも小麦粉と水ではカップに入る量が異なります。カップへの換算には材料の密度が必要です。",
  "mass.faq.q": "1ポンドは何キログラムですか？",
  "mass.faq.body":
    "正確に0.45359237 kgで、約0.5 kg弱です。150 lbは約68.04 kg、1 kgは約2.205 lbです。",
  "mass.sources.title": "参考資料",
  "mass.sources.body":
    "換算係数を含むNIST SP 811『国際単位系（SI）の使用ガイド』: https://www.nist.gov/pml/special-publication-811.",
  "mass.example.0": "1ポンドをキログラムに換算",
  "mass.example.1": "1キログラムをグラムに換算",
  "mass.example.2": "16オンスをポンドに換算",
} satisfies Record<keyof typeof en, string>;
