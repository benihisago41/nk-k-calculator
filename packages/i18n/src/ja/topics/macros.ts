import type { messages as en } from "../../topics/macros";
export const messages = {
  "macros.operation.protein-grams": "たんぱく質のグラム数",
  "macros.operation.carbohydrate-grams": "炭水化物のグラム数",
  "macros.operation.fat-grams": "脂質のグラム数",
  "macros.field.calories": "1日のエネルギー量",
  "macros.field.protein": "たんぱく質の割合",
  "macros.field.carbohydrate": "炭水化物の割合",
  "macros.field.fat": "脂質の割合",
  "macros.field.age": "年齢",
  "macros.unit.kcal": "キロカロリー毎日（kcal/日）",
  "macros.unit.percent": "エネルギーに占める割合（%）",
  "macros.unit.years": "年（歳）",
  "macros.answer.unit": "g/日",
  "macros.working.summary":
    "{question}：{calories} kcal/日の内訳は、たんぱく質{protein}%、炭水化物{carbohydrate}%、脂質{fat}%です。選択した栄養素のエネルギー量を、たんぱく質・炭水化物は4 kcal/g、脂質は9 kcal/gで割ると{answer} g/日です。成人の年齢条件：{age}。",
  "macros.visual.description":
    "棒グラフは1日のエネルギー量を各栄養素の割合で分けて示します。それぞれのグラム数は、たんぱく質と炭水化物ではエネルギー量を4で、脂質では9で割って算出します。この内訳は入力条件の計算例であり、推奨値ではありません。",
  "macros.visual.alternative":
    "正確な数値と単位は表示テキストに記載しています。予測値や条件を変えた場合の値は、医療上の測定値や処方ではありません。",
  "macros.visual.caption": "1日のエネルギーを割合とグラム数で表示",
  "macros.visual.summary":
    "{calories} kcal/日：たんぱく質は{proteinKcal} kcalで{proteinGrams} g、炭水化物は{carbohydrateKcal} kcalで{carbohydrateGrams} g、脂質は{fatKcal} kcalで{fatGrams} gです。",
  "macros.visual.total": "1日のエネルギー量",
  "macros.visual.kcal": "kcal/日",
  "macros.visual.protein": "たんぱく質",
  "macros.visual.carbohydrate": "炭水化物",
  "macros.visual.fat": "脂質",
  "macros.visual.part": "{grams} g・{kcal} kcal",
  "macros.error.invalid-field":
    "指定された単位で有効な数値を入力してください。",
  "macros.error.out-of-range":
    "説明に記載された入力範囲内の値を使用してください。",
  "macros.error.output-overflow":
    "結果が対応する数値または金額の範囲を超えています。",
  "lesson.macros.intro.title": "三大栄養素へのエネルギー配分",
  "lesson.macros.intro.body":
    "この計算機は、入力したエネルギー配分をグラム数に換算します。食事内容、カロリー目標、推奨する栄養素の割合を決めるものではありません。",
  "lesson.macros.method.title": "計算内容を選び、値を入力",
  "lesson.macros.method.body":
    "エネルギー量と、合計がちょうど100%になる3つの割合を入力します。グラム数を表示する栄養素を選びます。同じ入力値で3種類すべてを計算できます。",
  "lesson.macros.formula":
    "たんぱく質 g = E × p ÷ 100 ÷ 4、炭水化物 g = E × c ÷ 100 ÷ 4、脂質 g = E × f ÷ 100 ÷ 9。Eは1日のkcal、p・c・fは合計100%となる各栄養素のエネルギー割合です。",
  "lesson.macros.mistakes.title": "よくある間違い",
  "lesson.macros.mistakes.body":
    "エネルギーの割合は、グラム数の割合ではありません。脂質は1 gあたりのエネルギーが大きいため、脂質のエネルギー割合が30%でも、総重量に占める割合が30%になるわけではありません。",
  "lesson.macros.limits.title": "前提と制限",
  "lesson.macros.limits.body":
    "成人の年齢条件は20～120歳、エネルギー量は100～10000 kcal/日、各割合は0～100%で合計を正確に100%とします。一般的な4/4/9 kcal/gの係数を使用します。食品、食物繊維、アルコール、糖アルコールでは値が異なる場合があります。食事の処方、アレルギー対応、臨床栄養評価には対応しません。教育目的の情報であり、医療上の助言、診断、個別の栄養計画ではありません。",
  "lesson.macros.faq.q": "初期設定の割合は推奨値ですか？",
  "lesson.macros.faq.a":
    "いいえ。計算例として示しているだけです。適切な摂取量は個人の状況によって異なり、初期設定値から判断できません。",
  "lesson.macros.sources.title": "計算方法と参考資料",
  "lesson.macros.sources.body":
    "米国農務省国立農業図書館は、たんぱく質と炭水化物は4 kcal/g、脂質は9 kcal/gという一般的なエネルギー係数を紹介しています：https://www.nal.usda.gov/programs/fnic 。これらは換算係数であり、エネルギー量や配分を推奨するものではありません。",
  "lesson.macros.example.1": "1日1800 kcalの場合のたんぱく質",
  "lesson.macros.example.2": "同じ条件での炭水化物",
  "lesson.macros.example.3": "同じ条件での脂質",
} satisfies Record<keyof typeof en, string>;
