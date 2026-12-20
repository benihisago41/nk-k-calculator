import type { messages as en } from "../../topics/baking-ratios";

export const messages = {
  "baking-ratios.field.ingredient": "材料",
  "baking-ratios.field.flour": "小麦粉",
  "baking-ratios.field.percentage": "ベーカーズパーセント",
  "baking-ratios.unit.gram": "グラム（g）",
  "baking-ratios.unit.percent": "粉に対する割合（%）",
  "baking-ratios.answer.gram": "g",
  "baking-ratios.answer.percent": "%",
  "baking-ratios.variable.percentage": "ベーカーズパーセント",
  "baking-ratios.variable.ingredient": "材料の重量",
  "baking-ratios.variable.flour": "小麦粉の重量",
  "baking-ratios.operation.baker-percent": "割合を求める",
  "baking-ratios.working.baker-percent":
    "p = m ÷ F × 100 = {ingredient} g ÷ {flour} g × 100 = {answer}%",
  "baking-ratios.formula.baker-percent": "p = m ÷ F × 100",
  "baking-ratios.example.baker-percent": "小麦粉500 gに対して水325 g",
  "baking-ratios.operation.ingredient-mass": "材料の量を求める",
  "baking-ratios.working.ingredient-mass":
    "m = F × p ÷ 100 = {flour} g × {percentage} ÷ 100 = {answer} g",
  "baking-ratios.formula.ingredient-mass": "m = F × p ÷ 100",
  "baking-ratios.example.ingredient-mass":
    "小麦粉500 g、加水率65%のときの水の量",
  "baking-ratios.operation.flour-mass": "小麦粉の量を求める",
  "baking-ratios.working.flour-mass":
    "F = m × 100 ÷ p = {ingredient} g × 100 ÷ {percentage} = {answer} g",
  "baking-ratios.formula.flour-mass": "F = m × 100 ÷ p",
  "baking-ratios.example.flour-mass": "水325 gが65%に当たる小麦粉の量",
  "baking-ratios.error.invalid-field":
    "数値を入力してください（例：500、65）。",
  "baking-ratios.error.nonpositive-dimension":
    "小麦粉は0より大きい値、材料は0以上にしてください。小麦粉の量を求めるときは、割合も0より大きい値が必要です。",
  "baking-ratios.error.output-overflow": "答えが対応範囲を超えています。",
  "baking-ratios.visual.caption": "小麦粉を基準にした材料の量",
  "baking-ratios.visual.flour": "小麦粉",
  "baking-ratios.visual.ingredient": "材料",
  "baking-ratios.visual.share": "小麦粉の{percentage}%",
  "baking-ratios.visual.reference": "100%（基準）",
  "baking-ratios.visual.summary":
    "材料{ingredient} gは、小麦粉{flour} gの{percentage}%です。",
  "baking-ratios.visual.description":
    "同じ目盛りの2本の棒です。小麦粉が基準の100%で、材料の棒はその長さに対するベーカーズパーセントを表します。100%を超えると、小麦粉より長い棒になります。",
  "baking-ratios.visual.alternative":
    "図の重量と割合は、答えと計算手順に示した数値と同じです。",
  "baking-ratios.intro.title": "すべての材料を小麦粉に対する割合で表す",
  "baking-ratios.intro.body":
    "製パンでは、配合を小麦粉の重量に対する割合で表します。小麦粉は常に100%で、水65%は小麦粉100 gに対して水65 gという意味です。加水率の確認、生地量の増減、手元の材料に合う小麦粉の量の計算に使えます。",
  "baking-ratios.mistakes.title": "よくある間違い",
  "baking-ratios.mistakes.body":
    "ベーカーズパーセントの合計は100%にはなりません。小麦粉500 gと水325 gの生地は加水率65%ですが、生地全体の65%が水という意味ではありません。材料はすべてグラムで量ってください。カップでは比率が安定しません。2種類の粉を使う場合は、合計を100%とします。",
  "baking-ratios.limits.title": "前提と制限",
  "baking-ratios.limits.body":
    "小麦粉は0より大きい値が必要です。材料の重量と割合は0でもかまいませんが、小麦粉の量を求めるときは割合も0より大きくしてください。100%を超える割合も有効です。ここでの加水率は加えた水だけを数え、粉、卵、牛乳に含まれる水分は含みません。",
  "baking-ratios.faq.q": "一般的なベーカーズパーセントはどのくらいですか？",
  "baking-ratios.faq.a":
    "基本的なパン生地は、水が約60～75%、塩が2%、インスタントドライイーストが1～2%ほどです。チャバタでは水が80%以上になることもあり、ベーグルは55%前後です。",
  "baking-ratios.sources.title": "出典",
  "baking-ratios.sources.body":
    "計量の表記：NIST SP 811、https://www.nist.gov/pml/special-publication-811 。ベーカーズパーセントは製パン業界の標準的な慣行に従っています。",
} satisfies Record<keyof typeof en, string>;
