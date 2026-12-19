import type { messages as en } from "../../topics/standard-deviation";
export const messages = {
  "standard-deviation.operation.population": "母集団",
  "standard-deviation.operation.sample": "標本",
  "standard-deviation.field.values": "値（セミコロン区切り）",
  "standard-deviation.field.mean": "平均値",
  "standard-deviation.field.variance": "分散",
  "standard-deviation.field.count": "個数",
  "standard-deviation.field.divisor": "除数",
  "standard-deviation.working.population":
    "{count} 個の値の平均は {mean}。分散 = 偏差平方和 ÷ {divisor} = {variance}。σ = √{variance} = {answer}",
  "standard-deviation.working.sample":
    "{count} 個の値の平均は {mean}。分散 = 偏差平方和 ÷ {divisor} (n − 1) = {variance}。s = √{variance} = {answer}",
  "standard-deviation.result": "結果",
  "standard-deviation.error.invalid-field":
    "1〜100個の数値をセミコロンで区切って入力してください。例：4;7;7;9。",
  "standard-deviation.error.invalid-domain":
    "標本には少なくとも2つの値が必要です。",
  "standard-deviation.error.output-overflow": "結果が対応範囲を超えています。",
  "standard-deviation.visual.caption":
    "入力値と平均値、その両側の標準偏差1つ分",
  "standard-deviation.visual.mean": "平均値",
  "standard-deviation.visual.low": "−1 標準偏差",
  "standard-deviation.visual.high": "+1 標準偏差",
  "standard-deviation.visual.band":
    "{count} 個中 {inside} 個が {low} から {high} の範囲内です",
  "standard-deviation.visual.summary":
    "{min}から{max}までの{count}個の値をドット図で示します。平均値は{mean}、平均値の両側に標準偏差1つ分を取ると{low}から{high}で、その中に{inside}個の値があります。",
  "standard-deviation.visual.description":
    "値のドット図に平均値と、その両側に標準偏差1つ分の帯を表示します。",
  "standard-deviation.visual.alternative":
    "数直線上の各値を点で示し、同じ値は縦に積み重なります。平均値の印と、その上下に標準偏差1つ分を示す帯を表示します。正確な数値は答えと計算過程に記載されます。",
  "lesson.standard-deviation.formula.population": "σ = √(Σ(xᵢ − μ)² ÷ n)",
  "lesson.standard-deviation.formula.sample": "s = √(Σ(xᵢ − x̄)² ÷ (n − 1))",
  "lesson.standard-deviation.variable.sigma": "母標準偏差",
  "lesson.standard-deviation.variable.s": "標本標準偏差",
  "lesson.standard-deviation.variable.value": "一覧の値",
  "lesson.standard-deviation.variable.mu": "母平均",
  "lesson.standard-deviation.variable.mean": "標本平均",
  "lesson.standard-deviation.variable.count": "値の個数",
  "lesson.standard-deviation.intro.title": "標準偏差が表すもの",
  "lesson.standard-deviation.intro.body":
    "標準偏差は、算術平均の周りに値がどの程度広がっているかを、元の単位で表します。偏差を二乗すると正負が打ち消し合わず、平方根を取ることで単位が元に戻ります。",
  "lesson.standard-deviation.meaning.title": "母集団と標本のどちらを選ぶ？",
  "lesson.standard-deviation.meaning.body":
    "説明したい値が対象グループ全体の場合（例：1クラスの全テスト得点）は母集団を選びます。より大きなグループの広がりを推定するために抽出した値なら標本を選びます。値はセミコロンで区切って入力してください。標本には2つ以上の値が必要です。",
  "lesson.standard-deviation.example.0": "平均5の母集団",
  "lesson.standard-deviation.example.1": "標本としての1、3、5",
  "lesson.standard-deviation.example.2": "すべて同じ値ならばらつきはない",
  "lesson.standard-deviation.mistakes.title": "よくある間違い",
  "lesson.standard-deviation.mistakes.body":
    "分散と標準偏差を混同しないでください。分散の単位は二乗されています。通常の標本分散の推定ではnで割らず、n − 1で割ります。測定値すべてに偏りがある場合、ばらつきが小さくても正確とは限りません。",
  "lesson.standard-deviation.limits.title": "前提と制限",
  "lesson.standard-deviation.limits.body":
    "この計算機は重み付けのない数値観測を扱い、測定誤差モデルを仮定しません。標本分散にはベッセルの補正を使います。標本標準偏差そのものは一般に不偏推定量ではありません。正規性や信頼区間を示すものではありません。数値入力は有効数字最大30桁、内部計算は50桁で扱い、表示用の丸めは計算に影響しません。",
  "lesson.standard-deviation.sources.title": "出典",
  "lesson.standard-deviation.sources.body":
    "NIST Engineering Statistics Handbook（尺度の指標）：https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm",
  "lesson.standard-deviation.faq.q":
    "標本ではなぜ観測数より1少ない数で割るのですか？",
  "lesson.standard-deviation.faq.a":
    "同じ観測値から平均を推定するため、自由度を1つ使います。偏差平方和をn − 1で割ると、1つの母集団から独立に抽出した観測値について、慣例的な不偏分散推定値になります。",
} satisfies Record<keyof typeof en, string>;
