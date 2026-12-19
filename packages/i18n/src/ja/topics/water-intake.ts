import type { messages as en } from "../../topics/water-intake";
export const messages = {
  "water-intake.operation.water-volume": "1日の水分量",
  "water-intake.field.weight": "体重",
  "water-intake.field.rate": "設定係数",
  "water-intake.field.age": "年齢",
  "water-intake.unit.kg": "キログラム（kg）",
  "water-intake.unit.rate": "体重1 kg・1日あたりのミリリットル（mL/kg/日）",
  "water-intake.unit.years": "年（歳）",
  "water-intake.answer.unit": "L/日",
  "water-intake.working.summary":
    "体重{weight} kg × 設定係数{rate} mL/kg/日 = {reference} mL/日。1000で割ると{answer} L/日です。成人の年齢条件：{age}。飲水目標を指示するものではありません。",
  "water-intake.visual.description":
    "同じ条件で算出した水分量をミリリットルと250 mLのコップの杯数で示します。単位換算であり、個人の飲水目標ではありません。食品からも水分を摂取します。",
  "water-intake.visual.alternative":
    "正確な数値と単位は表示テキストに記載しています。予測値や条件を変えた場合の値は、医療上の測定値や処方ではありません。",
  "water-intake.visual.caption": "同じ量を250 mLのコップの杯数で表示",
  "water-intake.visual.summary":
    "{litres} L/日は{millilitres} mL/日、または{glass} mLのコップ{glasses}杯分です。",
  "water-intake.visual.label": "杯（{glass} mLのコップ、1日 {millilitres} mL）",
  "water-intake.error.invalid-field":
    "指定されたメートル法の単位で有効な数値を入力してください。",
  "water-intake.error.out-of-range":
    "説明に記載された入力範囲内の値を使用してください。",
  "water-intake.error.output-overflow":
    "結果が対応する数値または金額の範囲を超えています。",
  "lesson.water-intake.intro.title": "水分量の条件計算",
  "lesson.water-intake.intro.body":
    "これは利用者が設定した係数を使う単位換算の計算例です。体重だけで水分補給の必要量が決まるわけではありません。初期設定の係数は計算例であり、推奨値ではありません。",
  "lesson.water-intake.method.title": "計算内容を選び、値を入力",
  "lesson.water-intake.method.body":
    "体重と、試算したい条件の係数を入力します。出力ではミリリットルをリットルに換算します。係数に飲み物、食品中の水分、その他の水分源を含めるべきかは判断しません。",
  "lesson.water-intake.formula":
    "L/日 = w × r ÷ 1000（wは体重kg、rは設定係数mL/kg/日）",
  "lesson.water-intake.mistakes.title": "よくある間違い",
  "lesson.water-intake.mistakes.body":
    "計算された量を、誰もが飲むべき量とみなさないでください。活動量、気候、病気、妊娠、授乳によって個人の必要量は変わり、食品由来の水分も含まれます。",
  "lesson.water-intake.limits.title": "前提と制限",
  "lesson.water-intake.limits.body":
    "成人の年齢条件20～120歳、体重20～350kg、条件係数1～50mL/kg/日です。臨床的な水分補給指針ではありません。水分制限、腎臓・心臓の疾患、病気、妊娠、授乳、持久運動への助言には使用しないでください。教育目的の情報であり、医療上の助言、診断、個別の栄養計画ではありません。",
  "lesson.water-intake.faq.q": "体重1 kgあたり30 mLは指示された目標ですか？",
  "lesson.water-intake.faq.a":
    "いいえ。単位換算を説明するための例示値です。計算機は係数や個人の水分摂取目標を指示しません。",
  "lesson.water-intake.sources.title": "計算方法と参考資料",
  "lesson.water-intake.sources.body":
    "CDCは、水分の必要量が年齢、活動量、妊娠、授乳によって異なり、食品からも水分を摂取すると説明しています：https://www.cdc.gov/healthy-weight-growth/water-healthy-drinks/ 。CDCはこれらの制限の説明に関する出典であり、利用者が入力するmL/kg係数の出典や推奨元ではありません。",
  "lesson.water-intake.example.1": "体重70 kg、設定係数30 mL/kg",
  "lesson.water-intake.example.2": "体重80 kg、係数25 mL/kg",
  "lesson.water-intake.example.3": "体重60 kg、係数40 mL/kg",
} satisfies Record<keyof typeof en, string>;
