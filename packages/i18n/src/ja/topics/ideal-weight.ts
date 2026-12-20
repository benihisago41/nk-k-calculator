import type { messages as en } from "../../topics/ideal-weight";
export const messages = {
  "ideal-weight.operation.bmi-weight": "BMIに対応する体重",
  "ideal-weight.field.height": "身長",
  "ideal-weight.field.targetBmi": "指定するBMI",
  "ideal-weight.field.age": "年齢",
  "ideal-weight.unit.cm": "センチメートル（cm）",
  "ideal-weight.unit.bmi": "体格指数（kg/m²）",
  "ideal-weight.unit.years": "年（歳）",
  "ideal-weight.answer.unit": "kg",
  "ideal-weight.working.summary":
    "指定したBMI {targetBmi} ×（身長{height} ÷ 100）² = {answer} kg。成人の年齢条件：{age}。この計算例で個人の理想体重が決まるわけではありません。",
  "ideal-weight.visual.description":
    "2つの目盛りで、入力した身長におけるBMIを体重（kg）に換算します。印は指定したBMIを示します。目安として示すもので、理想体重や健康体重を特定するものではありません。",
  "ideal-weight.visual.alternative":
    "正確な数値と単位は表示テキストに記載しています。予測値や条件を変えた場合の値は、医療上の測定値や処方ではありません。",
  "ideal-weight.visual.caption": "身長{height} cmにおけるBMIと体重",
  "ideal-weight.visual.summary":
    "身長{height} cmでは、BMI {bmi}は{answer} kgに相当します。目盛りはBMI {low}（{lowKg} kg）からBMI {high}（{highKg} kg）までです。",
  "ideal-weight.visual.bmi": "kg/m²",
  "ideal-weight.visual.kg": "kg",
  "ideal-weight.error.invalid-field":
    "指定されたメートル法の単位で有効な数値を入力してください。",
  "ideal-weight.error.out-of-range":
    "説明に記載された入力範囲内の値を使用してください。",
  "ideal-weight.error.output-overflow":
    "結果が対応する数値または金額の範囲を超えています。",
  "lesson.ideal-weight.intro.title": "指定した成人BMIに対応する体重",
  "lesson.ideal-weight.intro.body":
    "身長だけから決まる唯一の理想体重はありません。この計算機は、指定したBMI値について成人向けBMIの式を逆算します。目標を推奨したり、理想値と位置づけたりはしません。",
  "lesson.ideal-weight.method.title": "計算内容を選び、値を入力",
  "lesson.ideal-weight.method.body":
    "身長をセンチメートル、条件として指定するBMI、成人の年齢を入力します。結果はその条件についての数学的な答えであり、体重を変えるべきかを判断するものではありません。",
  "lesson.ideal-weight.formula":
    "w = B ×（h ÷ 100）²（wはkg、Bは指定BMI、hは身長cm）",
  "lesson.ideal-weight.mistakes.title": "よくある間違い",
  "lesson.ideal-weight.mistakes.body":
    "参考BMIと個人の健康目標を混同しないでください。筋肉量、体組成、病歴など、この計算以外の事情も関係します。",
  "lesson.ideal-weight.limits.title": "前提と制限",
  "lesson.ideal-weight.limits.body":
    "成人の年齢20～120歳、身長100～250cm、指定BMI 10～50を対象とします。範囲は計算条件の制御用であり、推奨範囲ではありません。子ども、妊娠中の方、治療計画には使用しないでください。体重変化に関する助言は行いません。教育目的の情報であり、医療上の助言、診断、個別の栄養計画ではありません。",
  "lesson.ideal-weight.faq.q": "なぜ理想体重を一つだけ示さないのですか？",
  "lesson.ideal-weight.faq.a":
    "身長だけから個人の健康目標を導くことはできません。指定したBMIは明示的な仮定であり、出力はその値をキログラムに換算したものです。",
  "lesson.ideal-weight.sources.title": "計算方法と参考資料",
  "lesson.ideal-weight.sources.body":
    "CDCのメートル法によるBMIの式を代数的に変形しています：https://www.cdc.gov/growth-chart-training/hcp/using-bmi/calculating-bmi.html 。CDCの概要ではBMIを文脈とあわせて解釈する必要性を説明しています：https://www.cdc.gov/bmi/about/index.html 。いずれの資料も、この計算機の例示BMIを個人目標として推奨していません。",
  "lesson.ideal-weight.example.1": "身長200 cm、指定BMI 20",
  "lesson.ideal-weight.example.2": "身長160 cm、指定BMI 25",
  "lesson.ideal-weight.example.3": "身長180 cm、指定BMI 25",
} satisfies Record<keyof typeof en, string>;
