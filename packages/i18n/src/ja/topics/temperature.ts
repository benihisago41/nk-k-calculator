import type { messages as en } from "../../topics/temperature";
export const messages = {
  "temperature.operation.convert": "温度を換算",
  "temperature.field.value": "数値",
  "temperature.field.source": "換算元",
  "temperature.field.target": "換算先",
  "temperature.working.convert": "{value} {source} = {answer} {target}",
  "temperature.unit.c": "摂氏 (°C)",
  "temperature.unit.f": "華氏 (°F)",
  "temperature.unit.k": "ケルビン (K)",
  "temperature.symbol.c": "°C",
  "temperature.symbol.f": "°F",
  "temperature.symbol.k": "K",
  "temperature.visual.caption": "2つの目盛りで同じ温度を表示",
  "temperature.visual.summary":
    "目盛りをそろえた温度尺度です。上の尺度の {value} {source} の位置は、下の尺度の {answer} {target} に対応します。",
  "temperature.visual.note":
    "目盛り：摂氏と華氏が一致する−40°、水の凝固点、体温、水の沸点。",
  "temperature.visual.description":
    "両方の尺度は同じ温度範囲で描かれています。摂氏と華氏が一致する−40、水の凝固点、体温、水の沸点で目盛りが対応し、マーカーは入力値を示します。",
  "temperature.visual.alternative":
    "答えと計算手順に、両方の温度と単位記号を示しています。",
  "temperature.error.invalid-field":
    "12や0.5のような数値を入力し、両方の単位を選んでください。",
  "temperature.error.incompatible-units": "温度の単位を2つ選んでください。",
  "temperature.error.below-absolute-zero":
    "絶対零度（0 K、−273.15 °C、−459.67 °F）より低い温度です。",
  "temperature.error.output-overflow":
    "結果が大きすぎるか小さすぎて表示できません。",
  "temperature.intro.title": "ゼロ点が異なる3つの温度尺度",
  "temperature.intro.body":
    "摂氏、華氏、ケルビンではゼロ点が異なるため、換算には倍率だけでなくオフセットも必要です。ケルビンは可能な最低温度である絶対零度を起点とします。",
  "temperature.formula": "F = C × 9/5 + 32、K = C + 273.15",
  "temperature.variable.c": "摂氏の温度",
  "temperature.variable.f": "華氏の温度",
  "temperature.variable.k": "ケルビンの温度",
  "temperature.limits.title": "定義と適用範囲",
  "temperature.limits.body":
    "絶対零度は正確に0 K、−273.15 °C、−459.67 °Fです。これより低い値は受け付けません。海面では水は0 °C（32 °F）で凍り、100 °C（212 °F）で沸騰します。結果は有効数字6桁で表示しますが、計算では全桁を保持します。",
  "temperature.mistakes.title": "よくある間違い",
  "temperature.mistakes.body":
    "温度差はオフセットを加えず換算します。10 °Cの上昇は18 °Fの上昇であり、50 °Fではありません。この計算機は温度の値を換算します。ケルビンに度記号は付けません。",
  "temperature.faq.q": "摂氏と華氏が一致するのは何度ですか？",
  "temperature.faq.body":
    "−40度です。−40 °Cは正確に−40 °Fです。室温20 °Cは68 °F、体温37 °Cは98.6 °Fです。",
  "temperature.sources.title": "参考資料",
  "temperature.sources.body":
    "換算係数を含むNIST SP 811『国際単位系（SI）の使用ガイド』: https://www.nist.gov/pml/special-publication-811.",
  "temperature.example.0": "0 °Cを華氏に換算",
  "temperature.example.1": "100 °Cをケルビンに換算",
  "temperature.example.2": "−459.67 °Fをケルビンに換算",
} satisfies Record<keyof typeof en, string>;
