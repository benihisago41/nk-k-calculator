import type { messages as en } from "../../topics/body-fat";
export const messages = {
  "body-fat.operation.male-regression": "男性向け回帰式",
  "body-fat.operation.female-regression": "女性向け回帰式",
  "body-fat.field.weight": "体重",
  "body-fat.field.height": "身長",
  "body-fat.field.age": "年齢",
  "body-fat.unit.kg": "キログラム（kg）",
  "body-fat.unit.cm": "センチメートル（cm）",
  "body-fat.unit.years": "年（歳）",
  "body-fat.answer.unit": "%",
  "body-fat.working.summary":
    "{weight} kg × 10000 ÷（{height} cm）² = BMI {reference}。{question}：1.2 × {reference} + 0.23 × {age} − 5.4 から、男性向け回帰式ではさらに10.8を差し引き、{answer}%となります。",
  "body-fat.visual.description":
    "入力した体重を、予測割合に基づいて推定脂肪量と除脂肪量に分けた棒グラフです。誤差約4パーセントポイントの回帰推定であり、体組成の測定値ではありません。",
  "body-fat.visual.alternative":
    "正確な数値と単位は表示テキストに記載しています。予測値や条件を変えた場合の値は、医療上の測定値や処方ではありません。",
  "body-fat.visual.caption": "推定割合による体重の内訳",
  "body-fat.visual.summary":
    "体重{weight} kgのうち、BMI {bmi}で体脂肪率{answer}%と予測され、脂肪量は推定{fat} kg、除脂肪量は{fatFree} kgです。",
  "body-fat.visual.total": "体重",
  "body-fat.visual.fat": "推定脂肪量",
  "body-fat.visual.fat-free": "除脂肪量",
  "body-fat.visual.mass": "{value} kg",
  "body-fat.error.invalid-field":
    "指定されたメートル法の単位で有効な数値を入力してください。",
  "body-fat.error.out-of-range":
    "説明に記載された入力範囲内の値を使用してください。",
  "body-fat.error.output-overflow":
    "結果が対応する数値または金額の範囲を超えています。",
  "lesson.body-fat.intro.title": "体脂肪率の回帰推定",
  "lesson.body-fat.intro.body":
    "この計算機は、BMIと年齢に基づく公表済みの集団回帰式を計算します。概算であり、体組成の測定値、診断、フィットネス目標ではありません。",
  "lesson.body-fat.method.title": "計算内容を選び、値を入力",
  "lesson.body-fat.method.body":
    "公表された性別別回帰式を選び、成人の体重、身長、年齢を入力します。原典では男性と女性の係数を使用しています。入力BMIは計算機に記載された研究範囲内である必要があります。",
  "lesson.body-fat.formula":
    "体脂肪率 = 1.2 × BMI + 0.23 × A − 10.8 × S − 5.4。BMI = 10000 × w ÷ h²（wはkg、hはcm）、Aは歳。男性向け回帰式ではS=1、女性向けではS=0。",
  "lesson.body-fat.mistakes.title": "よくある間違い",
  "lesson.body-fat.mistakes.body":
    "筋肉量や個人の体組成によって、BMIに基づく推定が実態と異なる場合があります。小数点以下のわずかな差を、体脂肪の測定変化とみなさないでください。",
  "lesson.body-fat.limits.title": "前提と制限",
  "lesson.body-fat.limits.body":
    "対象範囲は成人の年齢20～83歳、BMI 13.9～40.9、体重20～350kg、身長100～250cmです。入力範囲内でも個人に適用できるとは限りません。子ども、妊娠中の方、臨床ケア、運動能力の目標には使用しないでください。公表された回帰式の推定誤差は体脂肪率で約4パーセントポイントですが、個人ではさらに大きくなる場合があります。教育目的の情報であり、医療上の助言、診断、個別の栄養計画ではありません。",
  "lesson.body-fat.faq.q": "スキャンや他の方法と結果が違うのはなぜですか？",
  "lesson.body-fat.faq.a":
    "この式は間接的な測定値から体脂肪を予測します。スキャン、皮下脂肪厚の測定などは異なる情報を測り、それぞれに不確かさがあります。",
  "lesson.body-fat.sources.title": "計算方法と参考資料",
  "lesson.body-fat.sources.body":
    "Deurenberg P、Weststrate JA、Seidell JC、1991年『体脂肪量の指標としてのBMI：年齢・性別別の予測式』：https://pubmed.ncbi.nlm.nih.gov/2043597/ 。成人向けの式はBMI、年齢、公表された男女別係数を使用し、推定標準誤差は体脂肪率で4.1パーセントポイントと報告されています。",
  "lesson.body-fat.example.1": "BMI 20で男性向け回帰式を使用",
  "lesson.body-fat.example.2": "同じ測定値で女性向け回帰式を使用",
  "lesson.body-fat.example.3": "BMI 25で男性向け回帰式を使用",
} satisfies Record<keyof typeof en, string>;
