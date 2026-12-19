import type { messages as en } from "../../topics/weighted-average";

export const messages = {
  "weighted-average.operation.weighted-mean": "加重平均",
  "weighted-average.field.values": "値（セミコロン区切り）",
  "weighted-average.field.weights": "重み（値と同じ順序）",
  "weighted-average.field.weightedSum": "加重和",
  "weighted-average.field.totalWeight": "重みの合計",
  "weighted-average.working.weighted-mean":
    "Σ(w × x) = {weightedSum}；Σw = {totalWeight}；{weightedSum} ÷ {totalWeight} = {answer}",
  "weighted-average.result": "加重平均",
  "weighted-average.error.invalid-field":
    "数値をセミコロンで区切って入力してください（例：88; 92; 75）。",
  "weighted-average.error.invalid-domain":
    "値1つにつき重みを1つ入力してください。重みに負の値は使えず、すべてを0にすることもできません。",
  "weighted-average.error.output-overflow": "結果が対応範囲を超えています。",
  "weighted-average.visual.caption": "それぞれの値と重みの割合、および加重平均",
  "weighted-average.visual.row": "値{index}",
  "weighted-average.visual.row-note": "重み{weight}・全体の{percent}%",
  "weighted-average.visual.mean": "加重平均",
  "weighted-average.visual.more": "{count}個のうち最初の{shown}個を表示",
  "weighted-average.visual.summary":
    "重み付きの{count}個の値です。加重和{weightedSum}を重みの合計{totalWeight}で割った加重平均は{answer}です。",
  "weighted-average.visual.description":
    "値をそれぞれ棒で表し、重みが全体に占める割合を添えます。最後に、同じ目盛りで加重平均を示します。",
  "weighted-average.visual.alternative":
    "それぞれの値、重み、加重平均を、同じ計算に基づいて文章でも示しています。",
  "lesson.weighted-average.intro.title": "加重平均とは",
  "lesson.weighted-average.intro.body":
    "加重平均は、値によって重みを変えて求める平均です。それぞれの値に重みを掛けて合計し、重みの合計で割ります。科目の成績、資産全体の収益率、アンケートの評点などに使われます。",
  "lesson.weighted-average.meaning.title": "使い方",
  "lesson.weighted-average.meaning.body":
    "値をセミコロンで区切って入力し、同じ順序で重みを入力します。重みには割合、単位数、個数など、相対的な重要度を表す数を使えます。合計を1や100にする必要はありません。",
  "lesson.weighted-average.formula.weighted-mean": "x̄w = Σ(wᵢ × xᵢ) / Σwᵢ",
  "lesson.weighted-average.example.0": "中央の値の重みを2倍にする",
  "lesson.weighted-average.example.1": "80の重みを3倍にする",
  "lesson.weighted-average.example.2": "重み0の値は結果に影響しない",
  "lesson.weighted-average.mistakes.title": "よくある間違い",
  "lesson.weighted-average.mistakes.body":
    "値の個数ではなく、重みの合計で割ってください。値と重みの対応がずれないように注意します。負の重みには対応していません。重みがすべて0の場合、平均は求められません。",
  "lesson.weighted-average.limits.title": "前提と制限",
  "lesson.weighted-average.limits.body":
    "1～100個の値と、同じ個数の重みに対応します。重みは0以上で、合計が0より大きくなければなりません。データを要約する平均であり、調査の設計、不確かさ、欠損値は扱いません。入力は有効数字30桁まで保持し、計算は50桁で行います。丸めるのは表示する答えだけです。",
  "lesson.weighted-average.sources.title": "出典",
  "lesson.weighted-average.sources.body":
    "加重算術平均の定義：Σ(wᵢxᵢ)/Σwᵢ。重みが異なる場合と0の場合を、別途作成した例で検算しています。",
  "lesson.weighted-average.faq.q": "重みの合計は100にする必要がありますか？",
  "lesson.weighted-average.faq.a":
    "いいえ。実際の重みの合計で割るため、すべての重みに同じ正の数を掛けても平均は変わりません。",
  "lesson.weighted-average.variable.item0": "加重平均",
  "lesson.weighted-average.variable.item1": "値",
  "lesson.weighted-average.variable.item2": "その値の重み",
} satisfies Record<keyof typeof en, string>;
