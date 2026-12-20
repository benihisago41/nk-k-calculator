import type { messages as en } from "../../topics/oven-temperature";

export const messages = {
  "oven-temperature.field.temperature": "温度",
  "oven-temperature.field.conventional": "通常オーブンの設定温度",
  "oven-temperature.field.reduction": "下げる温度",
  "oven-temperature.unit.celsius": "摂氏（°C）",
  "oven-temperature.unit.fahrenheit": "華氏（°F）",
  "oven-temperature.answer.celsius": "°C",
  "oven-temperature.answer.fahrenheit": "°F",
  "oven-temperature.variable.celsius": "摂氏温度",
  "oven-temperature.variable.fahrenheit": "華氏温度",
  "oven-temperature.variable.fan": "ファン式オーブンの設定温度",
  "oven-temperature.operation.celsius-to-fahrenheit": "°C → °F",
  "oven-temperature.working.celsius-to-fahrenheit":
    "F = C × 9/5 + 32 = {temperature} × 9/5 + 32 = {answer} °F",
  "oven-temperature.formula.celsius-to-fahrenheit": "F = C × 9/5 + 32",
  "oven-temperature.example.celsius-to-fahrenheit":
    "180 °Cのケーキを華氏表示のオーブンで焼く",
  "oven-temperature.operation.fahrenheit-to-celsius": "°F → °C",
  "oven-temperature.working.fahrenheit-to-celsius":
    "C = (F − 32) × 5/9 = ({temperature} − 32) × 5/9 = {answer} °C",
  "oven-temperature.formula.fahrenheit-to-celsius": "C = (F − 32) × 5/9",
  "oven-temperature.example.fahrenheit-to-celsius": "356 °Fを摂氏に戻す",
  "oven-temperature.operation.fan-adjustment": "ファン式",
  "oven-temperature.working.fan-adjustment":
    "T′ = T − r = {temperature} °C − {reduction} °C = {answer} °C",
  "oven-temperature.formula.fan-adjustment": "T′ = T − r",
  "oven-temperature.example.fan-adjustment":
    "180 °Cのレシピをファン式で20 °C下げて焼く",
  "oven-temperature.error.invalid-field": "数値を入力してください（例：180）。",
  "oven-temperature.error.nonpositive-dimension":
    "温度は絶対零度（−273.15 °C、−459.67 °F）以上、下げる温度は0以上にしてください。",
  "oven-temperature.error.output-overflow": "答えが対応範囲を超えています。",
  "oven-temperature.visual.caption.convert": "同じ設定温度を2つの目盛りで表示",
  "oven-temperature.visual.caption.fan":
    "通常オーブンとファン式の設定温度を同じ目盛りで表示",
  "oven-temperature.visual.summary.convert":
    "{celsius} °Cは{fahrenheit} °Fに当たります。",
  "oven-temperature.visual.summary.fan":
    "通常オーブンの{conventional} °Cから{reduction} °C下げ、ファン式では{fan} °Cに設定します。",
  "oven-temperature.visual.conventional": "通常",
  "oven-temperature.visual.fan": "ファン式",
  "oven-temperature.visual.reduction": "−{reduction} °C",
  "oven-temperature.visual.description":
    "換算では、上が摂氏、下が華氏の2本の目盛りを1つの印で示します。ファン式では、摂氏の目盛りに通常の設定、ファン式の設定、その差を示します。",
  "oven-temperature.visual.alternative":
    "図の温度は、答えと計算手順に示した数値と同じです。",
  "oven-temperature.intro.title": "オーブンの設定温度（°Cと°F）",
  "oven-temperature.intro.body":
    "海外のレシピでは温度が華氏で書かれていたり、ファンのない通常オーブンを前提にしていたりします。摂氏と華氏を正確に換算するほか、レシピや取扱説明書に従ってファン式（コンベクション）オーブン用に温度を下げられます。",
  "oven-temperature.mistakes.title": "よくある間違い",
  "oven-temperature.mistakes.body":
    "最初に換算の向きを確認してください。180 °Cは356 °Fですが、180 °Fは約82 °Cです。ファン式で下げる温度は、華氏ではなく摂氏の設定から引きます（20 °Cの差は36 °Fの差です）。オーブンの表示温度は正確とは限らないため、小数点以下にこだわるより庫内温度計を使う方が確実です。",
  "oven-temperature.limits.title": "前提と制限",
  "oven-temperature.limits.body":
    "換算は正確です。温度は絶対零度（−273.15 °C、−459.67 °F）まで負の値も使えます。ファン式で下げる温度は、レシピや機器の慣例に従って入力する値（一般に20 °C程度）で、物理定数ではありません。調整後の温度は絶対零度を下回れません。答えは1度単位で表示します。",
  "oven-temperature.faq.q": "ファン式オーブンでは何度下げればよいですか？",
  "oven-temperature.faq.a":
    "約20 °C下げるのが一般的な目安です。たとえば通常オーブンの180 °Cは、ファン式では160 °Cにします。自動で補正する機種もあるため、取扱説明書を確認してください。",
  "oven-temperature.sources.title": "出典",
  "oven-temperature.sources.body":
    "温度目盛りの定義：NIST SP 811、https://www.nist.gov/pml/special-publication-811 。",
} satisfies Record<keyof typeof en, string>;
