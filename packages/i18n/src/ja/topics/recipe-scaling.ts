import type { messages as en } from "../../topics/recipe-scaling";

export const messages = {
  "recipe-scaling.field.quantity": "材料の分量",
  "recipe-scaling.field.scaledQuantity": "調整後の分量",
  "recipe-scaling.field.originalServings": "レシピの人数",
  "recipe-scaling.field.targetServings": "作りたい人数",
  "recipe-scaling.unit.quantity": "任意の単位",
  "recipe-scaling.unit.serving": "人分",
  "recipe-scaling.answer.quantity": "単位は入力したものと同じです。",
  "recipe-scaling.answer.factor": "倍",
  "recipe-scaling.symbol.serving": "人分",
  "recipe-scaling.operation.recipe-scale": "分量を調整",
  "recipe-scaling.working.recipe-scale":
    "Q′ = Q × s₂ ÷ s₁ = {quantity} × {targetServings} ÷ {originalServings} = {answer}",
  "recipe-scaling.formula.recipe-scale": "Q′ = Q × s₂ ÷ s₁",
  "recipe-scaling.example.recipe-scale":
    "4人分で小麦粉250 gのレシピを12人分にする",
  "recipe-scaling.operation.recipe-factor": "倍率を求める",
  "recipe-scaling.working.recipe-factor":
    "k = s₂ ÷ s₁ = {targetServings} ÷ {originalServings} = {answer}",
  "recipe-scaling.formula.recipe-factor": "k = s₂ ÷ s₁",
  "recipe-scaling.example.recipe-factor": "4人分のレシピを12人分にする倍率",
  "recipe-scaling.operation.recipe-reverse": "元の分量に戻す",
  "recipe-scaling.working.recipe-reverse":
    "Q = Q′ × s₁ ÷ s₂ = {quantity} × {originalServings} ÷ {targetServings} = {answer}",
  "recipe-scaling.formula.recipe-reverse": "Q = Q′ × s₁ ÷ s₂",
  "recipe-scaling.example.recipe-reverse":
    "4人分から12人分に3倍した750 gを元に戻す",
  "recipe-scaling.variable.quantity": "元のレシピの分量",
  "recipe-scaling.variable.scaled": "調整後の分量",
  "recipe-scaling.variable.factor": "倍率",
  "recipe-scaling.error.invalid-field":
    "数値を入力してください（例：250、1.5）。",
  "recipe-scaling.error.nonpositive-dimension":
    "人数は0より大きい値、分量は0以上にしてください。",
  "recipe-scaling.error.output-overflow": "答えが対応範囲を超えています。",
  "recipe-scaling.visual.caption.recipe-scale": "分量に倍率を掛ける",
  "recipe-scaling.visual.caption.recipe-factor":
    "作る量が元のレシピの何倍になるか",
  "recipe-scaling.visual.caption.recipe-reverse":
    "調整後の分量を倍率で割って戻す",
  "recipe-scaling.visual.original": "{servings}人分",
  "recipe-scaling.visual.scaled": "{servings}人分",
  "recipe-scaling.visual.factor": "倍率",
  "recipe-scaling.visual.target": "作りたい人数",
  "recipe-scaling.visual.source": "レシピの人数",
  "recipe-scaling.visual.summary":
    "{originalServings}人分の{original}に倍率{factor}を掛けると、{targetServings}人分は{scaled}です。",
  "recipe-scaling.visual.summary.factor":
    "{targetServings}人分 ÷ {originalServings}人分で、倍率は{factor}です。",
  "recipe-scaling.visual.description":
    "元の分量、倍率（作りたい人数 ÷ レシピの人数）、調整後の分量を1つの式で示します。",
  "recipe-scaling.visual.alternative":
    "式の数値はすべて、答えと計算手順にも入力した単位で示しています。",
  "recipe-scaling.intro.title": "レシピの人数を変える",
  "recipe-scaling.intro.body":
    "人数を変えて作るときは、すべての材料に同じ倍率（作りたい人数 ÷ レシピの人数）を掛けます。グラム、カップ、小さじなど、使っている単位はそのままです。調整後の分量から元の分量を逆算することもできます。",
  "recipe-scaling.mistakes.title": "よくある間違い",
  "recipe-scaling.mistakes.body":
    "加熱時間、型の大きさ、オーブンの温度は、材料と同じ倍率にはなりません。生地が厚くなる場合は、温度を上げるのではなく時間を延ばします。材料ごとに計算し、丸めるのは計量するときだけにしてください。大量に作る場合、塩、香辛料、膨張剤は少し控えめにすることが多いため、味を見ながら調整します。",
  "recipe-scaling.limits.title": "前提と制限",
  "recipe-scaling.limits.body":
    "分量は0でもかまいません。人数はどちらも0より大きい値が必要で、半量で作る場合などのため小数も使えます。計算は正確な比例計算です。加熱時間、発酵、味付け、器具の容量は調整しません。",
  "recipe-scaling.faq.q": "卵のように割り切れない材料はどうしますか？",
  "recipe-scaling.faq.a":
    "使いやすい量に丸めてください。卵2個の1.5倍は3個ですが、3個の1.5倍は4.5個です。この場合は5個を溶いて約半個分を残すか、重さで量ります（殻を除いた卵は1個約50 gが目安です）。",
  "recipe-scaling.sources.title": "出典",
  "recipe-scaling.sources.body":
    "計量の表記：NIST SP 811、https://www.nist.gov/pml/special-publication-811 。",
} satisfies Record<keyof typeof en, string>;
