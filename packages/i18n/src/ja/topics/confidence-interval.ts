import type { messages as en } from "../../topics/confidence-interval";

export const messages = {
  "confidence-interval.operation.normal-interval": "平均の信頼区間",
  "confidence-interval.field.mean": "標本平均",
  "confidence-interval.field.sigma": "母標準偏差",
  "confidence-interval.field.count": "標本サイズ",
  "confidence-interval.field.critical": "臨界値",
  "confidence-interval.field.lower": "下限",
  "confidence-interval.field.upper": "上限",
  "confidence-interval.result": "誤差の範囲",
  "confidence-interval.working.normal-interval":
    "E = {critical} × {sigma} ÷ √{count} = {answer}；{mean} − {answer} = {lower}、{mean} + {answer} = {upper}",
  "confidence-interval.answer.range": "{lower}～{upper}",
  "confidence-interval.answer.margin": "{mean} ± {margin}",
  "confidence-interval.error.invalid-field":
    "すべての欄に数値を入力してください。",
  "confidence-interval.error.invalid-domain":
    "標準偏差と臨界値は0より大きい値、標本サイズは1～1,000,000の整数にしてください。",
  "confidence-interval.error.output-overflow": "結果が対応範囲を超えています。",
  "confidence-interval.visual.caption":
    "標本平均の両側に、誤差の範囲の分だけ区間が広がる",
  "confidence-interval.visual.mean": "平均",
  "confidence-interval.visual.lower": "下限",
  "confidence-interval.visual.upper": "上限",
  "confidence-interval.visual.range": "± {margin}（誤差の範囲）",
  "confidence-interval.visual.summary":
    "標本平均{mean}を中央に置いた数直線で、{lower}から{upper}までの区間を塗りつぶしています。片側の幅は{margin}です。",
  "confidence-interval.visual.description":
    "数直線に標本平均を示し、下限から上限までの区間を塗りつぶします。両側の幅はそれぞれ誤差の範囲に等しくなります。",
  "confidence-interval.visual.alternative":
    "標本平均、誤差の範囲、下限、上限を、同じ計算に基づいて文章でも示しています。",
  "lesson.confidence-interval.intro.title": "信頼区間が示すこと",
  "lesson.confidence-interval.intro.body":
    "平均の信頼区間は、標本平均に誤差の範囲を足し引きした区間です。誤差の範囲は、臨界値に標準誤差σ/√nを掛けて求めます。標本が大きいほど狭くなり、高い信頼水準を求めるほど広くなります。",
  "lesson.confidence-interval.meaning.title": "使い方",
  "lesson.confidence-interval.meaning.body":
    "標本平均、母標準偏差（あらかじめわかっているσ）、標本サイズ、求める信頼水準に対応する臨界値を入力します。よく使う両側の値は、90%で1.645、95%で1.96、99%で2.576です。",
  "lesson.confidence-interval.formula.normal-interval":
    "E = z* × σ / √n；区間は x̄ − E から x̄ + E",
  "lesson.confidence-interval.example.0": "標準誤差2つ分の区間",
  "lesson.confidence-interval.example.1": "標本サイズ9の小さな標本",
  "lesson.confidence-interval.example.2": "標準誤差1つ分の誤差の範囲",
  "lesson.confidence-interval.mistakes.title": "よくある間違い",
  "lesson.confidence-interval.mistakes.body":
    "標本標準偏差を入力して、結果をt分布による区間として扱わないでください。信頼水準95%とは、標本抽出を繰り返したときに、この方法で作った区間が真の平均を含む割合を表します。今回の区間が真の平均を含む確率ではありません。標本が独立に選ばれていることも重要です。",
  "lesson.confidence-interval.limits.title": "前提と制限",
  "lesson.confidence-interval.limits.body":
    "母標準偏差σが既知で、観測が独立しており、標本平均が正規分布に従う（または標本が大きく、それに近い）ことを前提とします。標本サイズは1～1,000,000、σと臨界値は0より大きい値です。t分布の臨界値の検索や、標本抽出の前提の確認は行いません。入力は有効数字30桁まで保持し、計算は50桁で行います。丸めるのは表示する答えだけです。",
  "lesson.confidence-interval.sources.title": "出典",
  "lesson.confidence-interval.sources.body":
    "NIST Engineering Statistics Handbook、平均の信頼限界：https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm",
  "lesson.confidence-interval.faq.q": "95%に1.96を使うのはなぜですか？",
  "lesson.confidence-interval.faq.a":
    "標準正規分布では、面積の95%が中心から標準偏差1.96個分（より正確には1.959964）以内にあります。この倍率を標準誤差に掛けると、両側95%の区間になります。",
  "lesson.confidence-interval.variable.item0": "誤差の範囲",
  "lesson.confidence-interval.variable.item1": "標本平均",
  "lesson.confidence-interval.variable.item2": "母標準偏差",
  "lesson.confidence-interval.variable.item3": "標本サイズ",
  "lesson.confidence-interval.variable.item4": "臨界値",
} satisfies Record<keyof typeof en, string>;
