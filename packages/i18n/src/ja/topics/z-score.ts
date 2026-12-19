import type { messages as en } from "../../topics/z-score";

export const messages = {
  "z-score.operation.standard-score": "標準得点（Zスコア）",
  "z-score.field.value": "値",
  "z-score.field.mean": "平均",
  "z-score.field.deviation": "標準偏差",
  "z-score.working.standard-score":
    "z = ({value} − {mean}) ÷ {deviation} = {answer}",
  "z-score.result": "Zスコア",
  "z-score.unit.standard-score": "σ",
  "z-score.error.invalid-field": "すべての欄に数値を入力してください。",
  "z-score.error.invalid-domain": "標準偏差は0より大きい値にしてください。",
  "z-score.error.output-overflow": "結果が対応範囲を超えています。",
  "z-score.visual.caption": "値が平均から標準偏差いくつ分離れているか",
  "z-score.visual.mean": "平均",
  "z-score.visual.value": "値",
  "z-score.visual.z": "z",
  "z-score.visual.note":
    "釣鐘形の曲線は、位置をつかむための参考図です。Zスコアだけでは、データが正規分布に従うことも、上位何%に当たるかもわかりません。",
  "z-score.visual.summary.above":
    "参考の釣鐘形曲線で、値{value}は平均{mean}より標準偏差{distance}個分上にあり、z = {answer}です。値より外側の裾を塗りつぶしています。",
  "z-score.visual.summary.below":
    "参考の釣鐘形曲線で、値{value}は平均{mean}より標準偏差{distance}個分下にあり、z = {answer}です。値より外側の裾を塗りつぶしています。",
  "z-score.visual.summary.at":
    "参考の釣鐘形曲線で、値{value}は平均{mean}とちょうど同じ位置にあり、z = 0です。",
  "z-score.visual.description":
    "釣鐘形の参考曲線に値の位置を示します。上の目盛りは平均からの距離を標準偏差の個数で、下の目盛りは対応する元の値で表します。",
  "z-score.visual.alternative":
    "値、平均、Zスコアを文章でも示しています。塗りつぶした裾は値から外側の範囲で、パーセンタイルは計算していません。",
  "lesson.z-score.intro.title": "Zスコアでわかること",
  "lesson.z-score.intro.body":
    "Zスコア（標準得点）は、値が平均から標準偏差いくつ分離れているかを表します。正なら平均より上、負なら平均より下です。単位がないため、テストの点数と競走のタイムのように、尺度の違う値も比べられます。日本でよく使われる偏差値は、50 + 10 × zで求められます。",
  "lesson.z-score.meaning.title": "使い方",
  "lesson.z-score.meaning.body":
    "値、比較する集団の平均、その集団の標準偏差を入力します。3つとも同じ量を同じ単位で表した数でなければなりません。標準偏差は0より大きい値が必要です。",
  "lesson.z-score.formula.standard-score": "z = (x − μ) / σ",
  "lesson.z-score.example.0": "クラスの平均が70点のときの85点",
  "lesson.z-score.example.1": "平均より標準偏差2個分低い値",
  "lesson.z-score.example.2": "平均とちょうど同じ値",
  "lesson.z-score.mistakes.title": "よくある間違い",
  "lesson.z-score.mistakes.body":
    "正のZスコアは平均より上という意味で、必ずしも良い結果とは限りません。標準偏差の欄に分散を入力したり、ある集団の平均と別の集団の標準偏差を組み合わせたりしないでください。",
  "lesson.z-score.limits.title": "前提と制限",
  "lesson.z-score.limits.body":
    "入力した平均と標準偏差を使い、1つの値を標準化します。平均や標準偏差の推定、正規分布の仮定、パーセンタイルやp値の計算、外れ値の判定は行いません。入力は有効数字30桁まで保持し、計算は50桁で行います。丸めるのは表示する答えだけです。",
  "lesson.z-score.sources.title": "出典",
  "lesson.z-score.sources.body":
    "OpenStax Introductory Statistics 2e、正規分布と標準化の項目：https://openstax.org/details/books/introductory-statistics-2e",
  "lesson.z-score.faq.q": "Zスコアが2なら、上位何%か決まりますか？",
  "lesson.z-score.faq.a":
    "分布を仮定した場合だけ決まります。標準化だけではパーセンタイルは決まりません。正規分布表から読み取る場合は、データが正規分布に従うという仮定を加えることになります。",
  "lesson.z-score.variable.item0": "Zスコア",
  "lesson.z-score.variable.item1": "値",
  "lesson.z-score.variable.item2": "平均",
  "lesson.z-score.variable.item3": "標準偏差",
} satisfies Record<keyof typeof en, string>;
