import type { messages as en } from "../../topics/length";
export const messages = {
  "length.operation.convert": "長さを換算",
  "length.field.value": "数値",
  "length.field.source": "換算元",
  "length.field.target": "換算先",
  "length.working.convert": "{value} {source} = {answer} {target}",
  "length.unit.mm": "ミリメートル (mm)",
  "length.unit.cm": "センチメートル (cm)",
  "length.unit.m": "メートル (m)",
  "length.unit.km": "キロメートル (km)",
  "length.unit.in": "インチ (in)",
  "length.unit.ft": "フィート (ft)",
  "length.unit.yd": "ヤード (yd)",
  "length.unit.mi": "マイル (mi)",
  "length.symbol.mm": "mm",
  "length.symbol.cm": "cm",
  "length.symbol.m": "m",
  "length.symbol.km": "km",
  "length.symbol.in": "in",
  "length.symbol.ft": "ft",
  "length.symbol.yd": "yd",
  "length.symbol.mi": "mi",
  "length.visual.caption": "2つの物差しで同じ長さを表示",
  "length.visual.summary":
    "目盛りをそろえた2つの尺度です。上の尺度の {value} {source} の位置は、下の尺度の {answer} {target} に対応します。",
  "length.visual.factor": "1 {source} = {factor} {target}",
  "length.visual.description":
    "マーカーは換算元の単位で入力した長さを示します。その下の物差しは同じ縮尺で換算先の単位を示し、マーカー位置の読みが答えです。",
  "length.visual.alternative":
    "答えと計算手順に、両方の値と単位記号を示しています。",
  "length.error.invalid-field":
    "12や0.5のような数値を入力し、両方の単位を選んでください。",
  "length.error.incompatible-units": "長さの単位を2つ選んでください。",
  "length.error.below-absolute-zero":
    "絶対零度（0 K、−273.15 °C、−459.67 °F）より低い温度です。",
  "length.error.output-overflow":
    "結果が大きすぎるか小さすぎて表示できません。",
  "length.intro.title": "メートル法とヤード・ポンド法の長さ",
  "length.intro.body":
    "測定した単位と換算先の単位を選びます。メートル法の単位は10の累乗で変わります。インチ、フィート、ヤード、マイルはメートルに対する固定倍率なので、換算係数1つで正確に換算できます。",
  "length.formula": "y = x × k",
  "length.variable.x": "換算元単位での値",
  "length.variable.k":
    "換算係数：換算元1単位あたりのメートル数 ÷ 換算先1単位あたりのメートル数",
  "length.variable.y": "換算先単位での値",
  "length.limits.title": "定義と適用範囲",
  "length.limits.body":
    "国際インチは正確に0.0254 mです。1フィートは正確に0.3048 m、1マイルは正確に1,609.344 mです。旧米国測量フィートは扱いません。結果は有効数字6桁で表示しますが、計算では全桁を保持します。",
  "length.mistakes.title": "よくある間違い",
  "length.mistakes.body":
    "長さと面積は別です。1 mは約3.28 ftですが、1 m²は約10.76 ft²です。大きな数を掛ける前に2.54などの係数を丸めないでください。負の値は反対方向の値として扱います。",
  "length.faq.q": "1インチは何センチメートルですか？",
  "length.faq.body":
    "正確に2.54 cmです。インチは1959年以来25.4 mmと定義されています。12インチは30.48 cm、3フィートは0.9144 mです。",
  "length.sources.title": "参考資料",
  "length.sources.body":
    "換算係数を含むNIST SP 811『国際単位系（SI）の使用ガイド』: https://www.nist.gov/pml/special-publication-811.",
  "length.example.0": "1インチをメートルに換算",
  "length.example.1": "3フィートをメートルに換算",
  "length.example.2": "1マイルをキロメートルに換算",
} satisfies Record<keyof typeof en, string>;
