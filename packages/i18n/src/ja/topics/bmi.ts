import type { messages as en } from "../../topics/bmi";
export const messages = {
  "bmi.operation.bmi": "成人のBMIを計算",
  "bmi.field.weight": "体重",
  "bmi.field.height": "身長",
  "bmi.field.age": "年齢",
  "bmi.unit.kg": "キログラム（kg）",
  "bmi.unit.cm": "センチメートル（cm）",
  "bmi.unit.years": "年（歳）",
  "bmi.answer.unit": "kg/m²",
  "bmi.working.summary":
    "{weight} kg × 10000 ÷（{height} cm × {height} cm）= {answer} kg/m²。年齢 {age} 歳により成人として計算しています。",
  "bmi.working.category":
    "{answer} kg/m² は、日本肥満学会の区分の範囲 {range} に該当します：{category}。",
  "bmi.range.below": "{to} 未満",
  "bmi.range.between": "{from} 以上 {to} 未満",
  "bmi.range.from": "{from} 以上",
  // The cut-offs equal WHO's; Japan counts obesity degrees from BMI 25.
  "bmi.category.underweight": "低体重（やせ）",
  "bmi.category.healthy": "普通体重",
  "bmi.category.overweight": "肥満（1度）",
  "bmi.category.obesity-1": "肥満（2度）",
  "bmi.category.obesity-2": "肥満（3度）",
  "bmi.category.obesity-3": "肥満（4度）",
  "bmi.answer.category": "日本肥満学会の区分：{category}（{range} kg/m²）",
  "bmi.answer.limit":
    "成人のみを対象としています。BMIはスクリーニング指標であり、診断ではありません。",
  "bmi.visual.caption": "15から40の目盛りで見るBMIの位置",
  "bmi.visual.summary":
    "15から40 kg/m²の目盛りで{answer}を示しています。日本肥満学会の区分では{category}（{range}）に該当します。",
  "bmi.visual.description":
    "目盛りと色分けで日本肥満学会の基準の18.5、25、30、35、40 kg/m²を示し、針は上記の区分を指します。目盛りの範囲は15から40です。",
  "bmi.visual.alternative":
    "正確な数値と単位は表示テキストに記載しています。予測値や条件を変えた場合の値は、医療上の測定値や処方ではありません。",
  "bmi.error.invalid-field":
    "指定されたメートル法の単位で有効な数値を入力してください。",
  "bmi.error.out-of-range":
    "説明に記載された入力範囲内の値を使用してください。",
  "bmi.error.output-overflow":
    "結果が対応する数値または金額の範囲を超えています。",
  "lesson.bmi.intro.title": "成人の体格指数（BMI）",
  "lesson.bmi.intro.body":
    "BMIは20歳以上の成人を対象とした、体重と身長によるスクリーニング指標です。体脂肪を直接測定するものでも、個人の診断でもありません。この計算機では数値とあわせて日本肥満学会の区分を表示します。18.5未満は低体重（やせ）、18.5以上25未満は普通体重、25以上は肥満です。肥満は1度（25以上30未満）、2度（30以上35未満）、3度（35以上40未満）、4度（40以上）に分かれます。境界の数値はWHO（世界保健機関）の区分と同じですが、WHOでは30以上を肥満とするため、呼び方が違います。区分は表示用に丸める前のBMI値で判定します。",
  "lesson.bmi.method.title": "計算内容を選び、値を入力",
  "lesson.bmi.method.body":
    "体重はキログラム、身長はセンチメートルで入力します。成人向けの式を使うことを確認するため、成人の年齢も入力してください。身長は二乗するため、測定誤差の影響を受けます。",
  "lesson.bmi.formula": "BMI = 10000 × w ÷ h²（wはkg、hはcm）",
  "lesson.bmi.mistakes.title": "よくある間違い",
  "lesson.bmi.mistakes.body":
    "センチメートル欄にメートル単位の値を入力しないでください。BMIでは筋肉と脂肪を区別できないため、より広い健康評価に代わるものではありません。",
  "lesson.bmi.limits.title": "前提と制限",
  "lesson.bmi.limits.body":
    "対象範囲は成人の年齢20～120歳、体重20～350kg、身長100～250cmです。これらは入力制限であり、このモデルが適切であることを保証しません。子ども、妊娠中の方、個別の臨床評価には別の方法が必要です。教育目的の情報であり、医療上の助言、診断、個別の栄養計画ではありません。",
  "lesson.bmi.faq.q": "BMIの数値で健康状態を診断できますか？",
  "lesson.bmi.faq.a":
    "いいえ。この区分は集団向けのスクリーニング範囲であり、診断ではありません。医学的な解釈には、本人の病歴、体組成、その他の所見も必要です。",
  "lesson.bmi.sources.title": "計算方法と参考資料",
  "lesson.bmi.sources.body":
    "BMIの式と日本肥満学会の区分は、厚生労働省の健康情報サイトに記載があります：https://kennet.mhlw.go.jp/information/information/food/e-02-001.html 。スクリーニング指標としての限界（CDC、英語）：https://www.cdc.gov/bmi/about/index.html 。WHOの成人BMI区分（英語）：https://www.who.int/data/gho/data/themes/topics/topic-details/GHO/body-mass-index 。",
  "lesson.bmi.example.1": "例：身長2.00 m、体重70 kg",
  "lesson.bmi.example.2": "例：身長1.60 m、体重64 kg",
  "lesson.bmi.example.3": "例：身長1.80 m、体重81 kg",
} satisfies Record<keyof typeof en, string>;
