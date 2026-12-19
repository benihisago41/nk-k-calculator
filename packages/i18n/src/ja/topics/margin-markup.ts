import type { messages as en } from "../../topics/margin-markup";

export const messages = {
  "unit.usd": "円",
  "unit.percent": "パーセント（%）",
  "finance.money": "¥{amount}",
  "finance.money.negative": "−¥{amount}",
  "finance.percent": "{value}%",
  "margin-markup.operation.margin": "売上高利益率（粗利率）",
  "margin-markup.operation.markup": "原価に対する上乗せ率",
  "margin-markup.field.cost": "原価",
  "margin-markup.field.price": "販売価格",
  "margin-markup.answer.margin": "売上高利益率",
  "margin-markup.answer.markup": "上乗せ率",
  "margin-markup.working.summary":
    "{question}：利益は ¥{price} − ¥{cost} です。利益を販売価格 ¥{price} で割ると売上高利益率、原価 ¥{cost} で割ると上乗せ率になり、100を掛けてパーセントにします。結果 = {answer}%。",
  "margin-markup.visual.caption.margin":
    "売上高利益率は販売価格に占める利益の割合",
  "margin-markup.visual.caption.markup": "上乗せ率は原価に対する利益の割合",
  "margin-markup.visual.caption.loss": "原価を下回る販売は損失",
  "margin-markup.visual.cost": "原価",
  "margin-markup.visual.price": "販売価格",
  "margin-markup.visual.profit": "利益",
  "margin-markup.visual.loss": "損失",
  "margin-markup.visual.summary.margin":
    "販売価格 {price} の内訳は原価 {cost} と利益 {profit} で、売上高利益率は {answer} です。",
  "margin-markup.visual.summary.markup":
    "原価 {cost} に利益 {profit} を上乗せすると販売価格は {price} となり、上乗せ率は {answer} です。",
  "margin-markup.visual.summary.loss":
    "原価 {cost} に対し、販売で回収した額は {price}、損失は {profit} で、結果は {answer} です。",
  "margin-markup.visual.note":
    "1個あたりの粗利益です。送料、間接費、消費税は含みません。",
  "margin-markup.visual.description":
    "棒グラフは販売価格を原価と利益に分けます。売上高利益率は利益を販売価格で、上乗せ率は同じ利益を原価で割ります。",
  "margin-markup.visual.alternative":
    "原価、販売価格、利益または損失は、棒グラフの横に正確な円の額で示しています。",
  "margin-markup.error.invalid-field":
    "原価と販売価格を1円単位で入力してください。どちらも0より大きい必要があります。",
  "margin-markup.error.out-of-range": "対応する範囲内の値を入力してください。",
  "margin-markup.error.output-overflow":
    "結果が対応する数値の範囲を超えています。",
  "lesson.margin-markup.intro.title": "売上高利益率と上乗せ率",
  "lesson.margin-markup.intro.body":
    "同じ利益でも、割合の出し方は2通りあります。売上高利益率（粗利率）は利益を販売価格と比べ、上乗せ率は利益を原価と比べます。販売価格1,000円、原価800円なら、売上高利益率は20%、上乗せ率は25%です。",
  "lesson.margin-markup.method.title": "計算内容を選び、数値を入力",
  "lesson.margin-markup.method.body":
    "販売価格に占める利益の割合を求める場合は売上高利益率、原価にどれだけ上乗せしたかを求める場合は上乗せ率を選びます。原価と販売価格は円で入力し、税込か税抜かをそろえてください。",
  "lesson.margin-markup.formula":
    "売上高利益率 = (P − C) ÷ P × 100。上乗せ率 = (P − C) ÷ C × 100。",
  "lesson.margin-markup.mistakes.title": "よくある間違い",
  "lesson.margin-markup.mistakes.body":
    "上乗せ率25%は、売上高利益率25%とは違います。小売業では「値入率」を販売価格に対する割合で使うことが多いため、どちらを基準にした率なのかを確かめてください。原価に含める費用もそろえましょう。この計算機は送料、間接費、消費税を推定しません。",
  "lesson.margin-markup.limits.title": "前提と適用範囲",
  "lesson.margin-markup.limits.body":
    "原価と販売価格は、どちらも1円単位の正の金額です。原価を下回る販売価格では割合が負になります。1個あたりの粗利益の比較で、事業全体の純利益ではありません。学習用の概算で、金融・税務・投資の助言ではありません。",
  "lesson.margin-markup.faq.q": "結果が負になることはありますか？",
  "lesson.margin-markup.faq.a":
    "あります。販売価格が原価を下回ると損失になり、売上高利益率と上乗せ率の両方が負になります。",
  "lesson.margin-markup.sources.title": "計算方法と参考資料",
  "lesson.margin-markup.sources.body":
    "売上高利益率と上乗せ率は、同じ1個あたりの利益を、それぞれ販売価格と原価で割ったものです。価格設定と事業の財務については、米国中小企業庁の解説があります：https://www.sba.gov/business-guide/manage-your-business/manage-your-finances 。上の例は、両方の割合を確かめるための独立した検証例です。",
  "lesson.margin-markup.example.1": "原価800円、販売価格1,000円の売上高利益率",
  "lesson.margin-markup.example.2": "同じ取引の上乗せ率",
  "lesson.margin-markup.example.3": "原価を下回る販売",
} satisfies Record<keyof typeof en, string>;
