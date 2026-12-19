import type { messages as en } from "../../topics/speed-conversion";
export const messages = {
  "speed-conversion.operation.convert": "速度を換算",
  "speed-conversion.field.value": "数値",
  "speed-conversion.field.source": "換算元",
  "speed-conversion.field.target": "換算先",
  "speed-conversion.working.convert": "{value} {source} = {answer} {target}",
  "speed-conversion.unit.m-per-s": "メートル毎秒 (m/s)",
  "speed-conversion.unit.km-per-h": "キロメートル毎時 (km/h)",
  "speed-conversion.unit.mi-per-h": "マイル毎時 (mph)",
  "speed-conversion.unit.ft-per-s": "フィート毎秒 (ft/s)",
  "speed-conversion.unit.knot": "ノット (kn)",
  "speed-conversion.symbol.m-per-s": "m/s",
  "speed-conversion.symbol.km-per-h": "km/h",
  "speed-conversion.symbol.mi-per-h": "mph",
  "speed-conversion.symbol.ft-per-s": "ft/s",
  "speed-conversion.symbol.knot": "kn",
  "speed-conversion.visual.caption": "2つの目盛りで同じ速度を表示",
  "speed-conversion.visual.summary":
    "目盛りをそろえた2つの尺度です。上の尺度の {value} {source} の位置は、下の尺度の {answer} {target} に対応します。",
  "speed-conversion.visual.factor": "1 {source} = {factor} {target}",
  "speed-conversion.visual.description":
    "マーカーは換算元の単位で入力した速度を示します。下の尺度は換算先の単位で表示され、マーカー位置の読みが答えです。",
  "speed-conversion.visual.alternative":
    "答えと計算手順に、両方の値と単位記号を示しています。",
  "speed-conversion.error.invalid-field":
    "12や0.5のような数値を入力し、両方の単位を選んでください。",
  "speed-conversion.error.incompatible-units":
    "速度の単位を2つ選んでください。",
  "speed-conversion.error.below-absolute-zero":
    "絶対零度（0 K、−273.15 °C、−459.67 °F）より低い温度です。",
  "speed-conversion.error.output-overflow":
    "結果が大きすぎるか小さすぎて表示できません。",
  "speed-conversion.intro.title": "さまざまな単位の速度",
  "speed-conversion.intro.body":
    "メートル毎秒、キロメートル毎時、マイル毎時、フィート毎秒、ノットの間で速度を換算します。速度の単位は距離の単位を時間の単位で割ったものなので、換算係数には両方が反映されます。",
  "speed-conversion.formula": "y = x × k",
  "speed-conversion.variable.x": "換算元単位での値",
  "speed-conversion.variable.k":
    "換算係数：換算元1単位あたりのメートル毎秒 ÷ 換算先1単位あたりのメートル毎秒",
  "speed-conversion.variable.y": "換算先単位での値",
  "speed-conversion.limits.title": "定義と適用範囲",
  "speed-conversion.limits.body":
    "1 km/hは正確に1,000/3,600 m/s、1 mphは正確に1,609.344/3,600 m/s、1ノットは1時間あたり1海里（1,852 m）です。分数は正確なまま計算し、結果は有効数字6桁で表示します。",
  "speed-conversion.mistakes.title": "よくある間違い",
  "speed-conversion.mistakes.body":
    "ノットはマイル毎時とは異なります。1 knは約1.151 mphです。この計算機は単位換算のみを行います。距離と時間から速度を求めるには、速度計算機を使ってください。",
  "speed-conversion.faq.q": "時速100 kmは何 mph ですか？",
  "speed-conversion.faq.body":
    "約62.14 mphです。逆に60 mphは正確に96.56064 km/h、36 km/hは正確に10 m/sです。",
  "speed-conversion.sources.title": "参考資料",
  "speed-conversion.sources.body":
    "換算係数を含むNIST SP 811『国際単位系（SI）の使用ガイド』: https://www.nist.gov/pml/special-publication-811.",
  "speed-conversion.example.0": "36 km/hをメートル毎秒に換算",
  "speed-conversion.example.1": "60 mphをキロメートル毎時に換算",
  "speed-conversion.example.2": "1ノットをキロメートル毎時に換算",
} satisfies Record<keyof typeof en, string>;
