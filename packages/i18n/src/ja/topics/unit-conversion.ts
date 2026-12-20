/** 単位名と記号。図中の記号は原表記を維持する。 */
const unitNames = {
  mm: ["ミリメートル (mm)", "mm"],
  cm: ["センチメートル (cm)", "cm"],
  m: ["メートル (m)", "m"],
  km: ["キロメートル (km)", "km"],
  in: ["インチ (in)", "in"],
  ft: ["フィート (ft)", "ft"],
  yd: ["ヤード (yd)", "yd"],
  mi: ["マイル (mi)", "mi"],
  mg: ["ミリグラム (mg)", "mg"],
  g: ["グラム (g)", "g"],
  kg: ["キログラム (kg)", "kg"],
  oz: ["常衡オンス (oz)", "oz"],
  lb: ["ポンド (lb)", "lb"],
  c: ["摂氏 (°C)", "°C"],
  f: ["華氏 (°F)", "°F"],
  k: ["ケルビン (K)", "K"],
  mm2: ["平方ミリメートル (mm²)", "mm²"],
  cm2: ["平方センチメートル (cm²)", "cm²"],
  m2: ["平方メートル (m²)", "m²"],
  km2: ["平方キロメートル (km²)", "km²"],
  in2: ["平方インチ (in²)", "in²"],
  ft2: ["平方フィート (ft²)", "ft²"],
  acre: ["エーカー (ac)", "ac"],
  hectare: ["ヘクタール (ha)", "ha"],
  shaku: ["尺（10/33 m）", "尺"],
  tsubo: ["坪（400/121 m²）", "坪"],
  tatami: ["畳（1.62 m²で計算）", "畳"],
  ml: ["ミリリットル (mL)", "mL"],
  l: ["リットル (L)", "L"],
  m3: ["立方メートル (m³)", "m³"],
  "us-fluid-ounce": ["米液量オンス (US fl oz)", "US fl oz"],
  "us-cup": ["米カップ", "US cup"],
  "us-pint": ["米液量パイント (US pt)", "US pt"],
  "us-quart": ["米液量クォート (US qt)", "US qt"],
  "us-gallon": ["米液量ガロン (US gal)", "US gal"],
  "imperial-fluid-ounce": ["英液量オンス (imp fl oz)", "imp fl oz"],
  "imperial-pint": ["英パイント (imp pt)", "imp pt"],
  "imperial-gallon": ["英ガロン (imp gal)", "imp gal"],
  ms: ["ミリ秒 (ms)", "ms"],
  s: ["秒 (s)", "s"],
  min: ["分 (min)", "min"],
  h: ["時間 (h)", "h"],
  day: ["日 (d)", "d"],
  week: ["週 (wk)", "wk"],
} as const;

import type { messages as en } from "../../topics/unit-conversion";
export const messages = {
  "unit-conversion.operation.convert": "単位を変換する",
  "unit-conversion.field.value": "値",
  "unit-conversion.field.source": "変換前",
  "unit-conversion.field.target": "変換後",
  "unit-conversion.working.convert": "{value} {source} = {answer} {target}",
  "unit-conversion.visual.description":
    "2本の目盛りで同じ長さを2つの単位で示します。上の目盛りでは入力した量、下の目盛りでは変換後の量をカーソルで示します。温度、負の値、0は、原点が共通でないオフセット尺度のため、式で表示します。",
  "unit-conversion.visual.alternative":
    "入力した量を、変換先の単位で表した同じ量に換算します。温度の場合は、変換に使う絶対温度の尺度であるケルビンでの両方の値も示します。",
  "unit-conversion.visual.caption": "2つの目盛りで表した同じ量",
  "unit-conversion.visual.caption.equation": "2つの単位で表した同じ量",
  "unit-conversion.visual.from": "入力値",
  "unit-conversion.visual.to": "変換後",
  "unit-conversion.visual.equals": "=",
  "unit-conversion.visual.kelvin":
    "絶対温度では、どちらの値も {kelvin} K です。",
  "unit-conversion.visual.summary":
    "{value} {source} は {answer} {target} と同じ量です。",
  "unit-conversion.error.invalid-field":
    "有効な値を入力し、対応する単位を選んでください。",
  "unit-conversion.error.incompatible-units":
    "同じ種類の単位を選んでください。",
  "unit-conversion.error.below-absolute-zero":
    "温度を絶対零度（0 K）より低くすることはできません。",
  "unit-conversion.error.output-overflow": "答えが対応範囲を超えています。",
  ...Object.fromEntries(
    Object.entries(unitNames).map(([id, [label]]) => [
      `unit-conversion.unit.${id}`,
      label,
    ]),
  ),
  ...Object.fromEntries(
    Object.entries(unitNames).map(([id, [, symbol]]) => [
      `unit-conversion.symbol.${id}`,
      symbol,
    ]),
  ),
  "lesson.unit-conversion.intro.title": "単位換算のしくみ",
  "lesson.unit-conversion.intro.body":
    "長さ、質量、温度、面積、体積、経過時間のうち、同じ種類の対応単位間で符号付き小数を換算します。単位一覧は明示的に定められており、通貨や暦に依存する単位は含みません。",
  "lesson.unit-conversion.formula.linear":
    "y = x × fₛ ÷ fₜ。変換元の量をSI基本単位に直し、変換先単位のSI換算係数で割ります。",
  "lesson.unit-conversion.formula.temperature":
    "K = C + 273.15; K = (F − 32) × 5 ÷ 9 + 273.15。温度は度数同士の比ではなく、絶対温度を経由して変換します。",
  "lesson.unit-conversion.variable.value": "入力した符号付きの量",
  "lesson.unit-conversion.variable.source-factor": "変換元単位のSI換算係数",
  "lesson.unit-conversion.variable.target-factor": "変換先単位のSI換算係数",
  "lesson.unit-conversion.variable.answer": "変換先単位で表した同じ量",
  "lesson.unit-conversion.variable.kelvin": "絶対温度",
  "lesson.unit-conversion.variable.celsius": "摂氏温度",
  "lesson.unit-conversion.variable.fahrenheit": "華氏温度",
  "lesson.unit-conversion.example.inch-metre":
    "国際インチからメートルへの正確な換算",
  "lesson.unit-conversion.example.pound-kilogram":
    "国際ポンドからキログラムへの換算",
  "lesson.unit-conversion.example.us-gallon":
    "米液量ガロンからリットルへの換算",
  "lesson.unit-conversion.example.imperial-gallon": "6畳を平方メートルに換算",
  "lesson.unit-conversion.example.freezing": "水の氷点を2つの尺度で表示",
  "lesson.unit-conversion.example.acre": "100平方メートルを坪に換算",
  "lesson.unit-conversion.example.day": "経過日数から秒への換算",
  "lesson.unit-conversion.mistakes.title": "よくある間違い",
  "lesson.unit-conversion.mistakes.body":
    "米慣用単位と英単位の体積を同じものとして扱わないでください。ガロンの容量は大きく異なります。温度尺度はゼロ点が異なるため、摂氏や華氏の値に尺度比を掛けたり割ったりするのは誤りです。ケルビンを経由し、オフセットを含めて換算します。長さのような線形量や符号付きの温度値には負の値も使えますが、0 K未満の物理的な温度は受け付けません。",
  "lesson.unit-conversion.limits.title": "精度と対応単位",
  "lesson.unit-conversion.limits.body":
    "入力は最大有効数字30桁の符号付き標準形式の小数です。桁区切りや指数表記は使えません。地域別の入力形式は入力時に標準化してください。計算には有効数字50桁を使い、中間値を表示用に丸めません。定義されたSI換算係数は有限小数で正確に表し、循環小数となる割り算は decimal.js により有効数字50桁に丸めます。比較許容誤差は1e-12に、基準値の絶対値の1e-12倍を加えた値です。温度はケルビンを経由し、許容誤差なしで0 K未満を拒否します。時間単位は固定された経過時間です（1日は86,400秒、1週は7日）。月と年は固定単位として扱いません。",
  "lesson.unit-conversion.faq.temperature.q":
    "温度には別の式が必要なのはなぜですか？",
  "lesson.unit-conversion.faq.temperature.a":
    "摂氏と華氏はオフセットのある尺度です。まず正確な一次変換式でケルビンに直し、次に変換先の尺度に換算します。ケルビンは絶対温度なので、0未満の値は無効です。",
  "lesson.unit-conversion.faq.gallons.q": "米ガロンと英ガロンは同じですか？",
  "lesson.unit-conversion.faq.gallons.a":
    "異なります。米液量ガロンは正確に3.785411784リットル、英ガロンは正確に4.54609リットルです。「ガロン」という名称だけで判断せず、表示された方式を選んでください。",
  "lesson.unit-conversion.sources.title": "規格と参考資料",
  "lesson.unit-conversion.sources.body":
    "SI基本単位の定義と接頭語：NIST, The International System of Units (SI), https://www.nist.gov/pml/owm/metric-si/si-units。インチ、ポンド、米ガロン、英ガロンの換算係数は、NIST Special Publication 811 に記載された国際定義に従います：https://www.nist.gov/pml/special-publication-811。エーカーの係数は4,046.8564224 m²です。1尺は10/33 m、1坪は400/121 m²（約3.3058 m²）として計算します。畳の大きさは地域によって違うため、不動産広告で1畳と数えるときの下限である1.62 m²を使います（不動産の表示に関する公正競争規約施行規則：https://www.rftc.jp/webkanri/kanri/wp-content/uploads/2019/02/h_sekoukisoku.pdf ）。単位係数は10進定数として実装し、独立した値を計算エンジンの検証データで確認しています。",
  "unit-conversion.dimension.length": "長さ",
  "unit-conversion.dimension.mass": "質量",
  "unit-conversion.dimension.temperature": "温度",
  "unit-conversion.dimension.area": "面積",
  "unit-conversion.dimension.volume": "体積",
  "unit-conversion.dimension.time": "時間",
} satisfies Record<keyof typeof en, string>;
