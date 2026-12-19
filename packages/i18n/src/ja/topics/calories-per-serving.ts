import type { messages as en } from "../../topics/calories-per-serving";

export const messages = {
  "calories-per-serving.field.totalCalories": "料理全体",
  "calories-per-serving.field.servings": "人数",
  "calories-per-serving.field.portionCalories": "1人分",
  "calories-per-serving.field.totalGrams": "出来上がりの重量",
  "calories-per-serving.field.portionGrams": "取り分ける重量",
  "calories-per-serving.unit.kcal": "キロカロリー（kcal）",
  "calories-per-serving.unit.serving": "人分",
  "calories-per-serving.unit.gram": "グラム（g）",
  "calories-per-serving.answer.kcal": "kcal",
  "calories-per-serving.answer.gram": "g",
  "calories-per-serving.answer.servings": "人分",
  "calories-per-serving.variable.portion": "取り分けた分のカロリー",
  "calories-per-serving.variable.total": "料理全体のカロリー",
  "calories-per-serving.operation.portion-calories": "1人分",
  "calories-per-serving.working.portion-calories":
    "e = E ÷ n = {totalCalories} kcal ÷ {servings} = {answer} kcal",
  "calories-per-serving.formula.portion-calories": "e = E ÷ n",
  "calories-per-serving.example.portion-calories":
    "1,000 kcalの料理を4人で分ける",
  "calories-per-serving.operation.recipe-calories": "料理全体",
  "calories-per-serving.working.recipe-calories":
    "E = e × n = {portionCalories} kcal × {servings} = {answer} kcal",
  "calories-per-serving.formula.recipe-calories": "E = e × n",
  "calories-per-serving.example.recipe-calories": "1人分250 kcalを4人分",
  "calories-per-serving.operation.portion-weight": "重量で取り分け",
  "calories-per-serving.working.portion-weight":
    "e = E × m ÷ M = {totalCalories} kcal × {portionGrams} g ÷ {totalGrams} g = {answer} kcal",
  "calories-per-serving.formula.portion-weight": "e = E × m ÷ M",
  "calories-per-serving.example.portion-weight":
    "800 g・1,000 kcalの料理から200 gを取り分ける",
  "calories-per-serving.error.invalid-field":
    "数値を入力してください（例：2400、8）。",
  "calories-per-serving.error.nonpositive-dimension":
    "人数と出来上がりの重量は0より大きい値、カロリーと取り分ける量は0以上にしてください。",
  "calories-per-serving.error.output-overflow":
    "答えが対応範囲を超えています。",
  "calories-per-serving.visual.caption.portion-calories":
    "料理全体のうちの1人分",
  "calories-per-serving.visual.caption.recipe-calories":
    "1人分を合計した料理全体",
  "calories-per-serving.visual.caption.portion-weight":
    "出来上がりの量に占める取り分けた分",
  "calories-per-serving.visual.one-serving": "{servings}人分のうち1人分",
  "calories-per-serving.visual.per-serving": "1人分",
  "calories-per-serving.visual.servings": "人数",
  "calories-per-serving.visual.whole": "料理全体",
  "calories-per-serving.visual.portion": "取り分けた分",
  "calories-per-serving.visual.rest": "残り",
  "calories-per-serving.visual.batch": "出来上がり全体（{totalCalories} kcal）",
  "calories-per-serving.visual.summary.count":
    "{totalCalories} kcalを{servings}人分に分けると、1人分は{portionCalories} kcalです。",
  "calories-per-serving.visual.summary.weight":
    "取り分けた{portionGrams} gは、全体{totalGrams} g・{totalCalories} kcalのうち{portionCalories} kcalに当たります。",
  "calories-per-serving.visual.description":
    "人数で分ける場合は、1人分を1マスとして自分の分を強調するか、1人分の合計を式で示します。重量で取り分ける場合は、出来上がりの量を取り分けた分と残りに分けた棒で示します。",
  "calories-per-serving.visual.alternative":
    "図のカロリー、人数、重量は、答えと計算手順に示した数値と同じです。",
  "calories-per-serving.intro.title": "手作り料理の1人分のカロリー",
  "calories-per-serving.intro.body":
    "材料のカロリーをすべて合計してから分けます。均等に人数で割る、1人分の値から全体を求める、出来上がりと取り分けた分の重量から求める、の3通りに対応します。重量を使う方法なら、均等に切り分けられなくても計算できます。",
  "calories-per-serving.mistakes.title": "よくある間違い",
  "calories-per-serving.mistakes.body":
    "重量は調理後に量ってください。煮込み料理は水分が蒸発して軽くなりますが、カロリーは減りません。調理前の重量で割ると、1 g当たりのカロリーを少なく見積もってしまいます。人数で割る方法は、実際に均等に分けた場合にだけ正しくなります。",
  "calories-per-serving.limits.title": "前提と制限",
  "calories-per-serving.limits.body":
    "人数と出来上がりの重量は0より大きい値が必要です。カロリーと取り分ける量は0でもよく、人数には小数も使えます。2回分を合わせた場合などのため、1回分より重い取り分けも入力できます。料理が均一に混ざり、材料の合計カロリーが正しいことが前提です。答えは1 kcal単位で表示します。学習用の目安であり、食事指導ではありません。",
  "calories-per-serving.faq.q": "カロリーとkcalは同じですか？",
  "calories-per-serving.faq.a":
    "日常で「カロリー」と呼ぶ食品のエネルギー量は、キロカロリー（kcal）を指すのが一般的です。1 kcalは4.184 kJなので、300 kcalは約1,255 kJです。",
  "calories-per-serving.sources.title": "出典",
  "calories-per-serving.sources.body":
    "材料の栄養データ：USDA FoodData Central、https://fdc.nal.usda.gov/ 。国内の食品には文部科学省の日本食品標準成分表も利用できます。計量の表記：NIST SP 811、https://www.nist.gov/pml/special-publication-811 。",
} satisfies Record<keyof typeof en, string>;
