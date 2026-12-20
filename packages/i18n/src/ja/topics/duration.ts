import type { messages as en } from "../../topics/duration";
export const messages = {
  "duration.operation.convert": "時間を換算",
  "duration.field.value": "数値",
  "duration.field.source": "換算元",
  "duration.field.target": "換算先",
  "duration.working.convert": "{value} {source} = {answer} {target}",
  "duration.unit.ms": "ミリ秒 (ms)",
  "duration.unit.s": "秒 (s)",
  "duration.unit.min": "分 (min)",
  "duration.unit.h": "時間 (h)",
  "duration.unit.day": "日 (d)",
  "duration.unit.week": "週 (wk)",
  "duration.symbol.ms": "ms",
  "duration.symbol.s": "s",
  "duration.symbol.min": "min",
  "duration.symbol.h": "h",
  "duration.symbol.day": "d",
  "duration.symbol.week": "wk",
  "duration.visual.caption": "2つの目盛りで同じ時間を表示",
  "duration.visual.summary":
    "目盛りをそろえた2つの尺度です。上の尺度の {value} {source} の位置は、下の尺度の {answer} {target} に対応します。",
  "duration.visual.factor": "1 {source} = {factor} {target}",
  "duration.visual.description":
    "マーカーは換算元の単位で入力した時間を示します。下の尺度は換算先の単位で表示され、マーカー位置の読みが答えです。",
  "duration.visual.alternative":
    "答えと計算手順に、両方の値と単位記号を示しています。",
  "duration.error.invalid-field":
    "12や0.5のような数値を入力し、両方の単位を選んでください。",
  "duration.error.incompatible-units": "時間の単位を2つ選んでください。",
  "duration.error.below-absolute-zero":
    "絶対零度（0 K、−273.15 °C、−459.67 °F）より低い温度です。",
  "duration.error.output-overflow":
    "結果が大きすぎるか小さすぎて表示できません。",
  "duration.intro.title": "経過時間の固定単位",
  "duration.intro.body":
    "ミリ秒、秒、分、時間、日、週の間で経過時間を換算します。各単位は秒に対して固定の値なので、正確な換算係数を1つ使います。",
  "duration.formula": "y = x × k",
  "duration.variable.x": "換算元単位での値",
  "duration.variable.k":
    "換算係数：換算元1単位あたりの秒数 ÷ 換算先1単位あたりの秒数",
  "duration.variable.y": "換算先単位での値",
  "duration.limits.title": "定義と適用範囲",
  "duration.limits.body":
    "1分は60秒、1時間は3,600秒、1日は86,400秒、1週間は604,800秒です。月と年は長さが一定でないため対象外です。結果は有効数字6桁で表示しますが、計算では全桁を保持します。",
  "duration.mistakes.title": "よくある間違い",
  "duration.mistakes.body":
    "時間は10進法の時計表示ではありません。1.5時間は1時間30分で、1時間50分ではありません。夏時間の切り替えをまたぐ暦日は23時間または25時間になる場合がありますが、この換算では常に24時間として扱います。",
  "duration.faq.q": "90分は何時間ですか？",
  "duration.faq.body":
    "1.5時間、つまり1時間30分です。2日は48時間、1,500ミリ秒は1.5秒です。",
  "duration.sources.title": "参考資料",
  "duration.sources.body":
    "換算係数を含むNIST SP 811『国際単位系（SI）の使用ガイド』: https://www.nist.gov/pml/special-publication-811.",
  "duration.example.0": "1時間を分に換算",
  "duration.example.1": "2日を時間に換算",
  "duration.example.2": "1,500ミリ秒を秒に換算",
} satisfies Record<keyof typeof en, string>;
