import type { messages as en } from "../../topics/consumption-tax";

export const messages = {
  "unit.usd": "円",
  "finance.money": "¥{amount}",
  "finance.money.negative": "−¥{amount}",
  "finance.percent": "{value}%",
  "consumption-tax.operation.add-tax": "税抜から税込を計算",
  "consumption-tax.operation.remove-tax": "税込から税抜を計算",
  "consumption-tax.field.price.add-tax": "税抜価格",
  "consumption-tax.field.price.remove-tax": "税込価格",
  "consumption-tax.field.rate": "消費税率",
  "consumption-tax.field.rounding": "1円未満の端数",
  "consumption-tax.rate-10": "10%（標準税率）",
  "consumption-tax.rate-8": "8%（新聞の定期購読。飲食料品は2027年3月31日まで）",
  "consumption-tax.rate-1": "1%（飲食料品。2027年4月1日～2029年3月31日）",
  "consumption-tax.rounding.floor": "切り捨て",
  "consumption-tax.rounding.half-up": "四捨五入",
  "consumption-tax.rounding.ceil": "切り上げ",
  "consumption-tax.answer.add-tax": "税込価格",
  "consumption-tax.answer.remove-tax": "税抜価格",
  "consumption-tax.working.add-tax":
    "消費税額 = {net}円 × {rate} ÷ {divisor}（{rounding}）= {tax}円。税込価格 = {net}円 + {tax}円 = {gross}円。",
  "consumption-tax.working.remove-tax":
    "消費税額 = {gross}円 × {rate} ÷ {divisor}（{rounding}）= {tax}円。税抜価格 = {gross}円 − {tax}円 = {net}円。",
  "consumption-tax.visual.caption": "税込価格の内訳",
  "consumption-tax.visual.net": "税抜価格",
  "consumption-tax.visual.tax": "消費税額",
  "consumption-tax.visual.gross": "税込価格",
  "consumption-tax.visual.summary":
    "税込価格 {gross} の内訳は、税抜価格 {net} と消費税額 {tax}（税率 {rate}）です。",
  "consumption-tax.visual.note":
    "税率は2026年12月20日時点の国税庁の公表内容です。国税と地方消費税の合計で計算します。",
  "consumption-tax.visual.description":
    "税込価格を、税抜価格と消費税額に分けて1本の棒で示します。",
  "consumption-tax.visual.alternative":
    "税抜価格、消費税額、税込価格は、棒グラフの横に正確な円の額で示します。",
  "consumption-tax.error.invalid-field":
    "価格は0円以上、1円単位で入力し、税率と端数の扱いを選んでください。",
  "consumption-tax.error.output-overflow":
    "結果が対応する金額の範囲を超えています。",
  "lesson.consumption-tax.intro.title": "消費税の税率",
  "lesson.consumption-tax.intro.body":
    "消費税の標準税率は10%です。酒類と外食を除く飲食料品と、定期購読契約で週2回以上発行される新聞には、8%の軽減税率が適用されます。飲食料品の税率は、2027年4月1日から2029年3月31日までの2年間、1%に引き下げられます。",
  "lesson.consumption-tax.method.title": "計算の向きと税率を選ぶ",
  "lesson.consumption-tax.method.body":
    "税抜価格がわかっている場合は「税抜から税込を計算」、税込価格がわかっている場合は「税込から税抜を計算」を選びます。税率は、商品の種類と購入する日に合わせて選んでください。1円未満の端数の扱いも選べます。",
  "lesson.consumption-tax.formula.add-tax": "T = N × r ÷ 100、G = N + T",
  "lesson.consumption-tax.formula.remove-tax":
    "T = G × r ÷ (100 + r)、N = G − T",
  "lesson.consumption-tax.mistakes.title": "よくある間違い",
  "lesson.consumption-tax.mistakes.body":
    "税込価格から10%を引いても税抜価格にはなりません。税込1,100円に含まれる消費税は、1,100 × 10 ÷ 110 = 100円で、110円ではありません。1枚の請求書に複数の商品がある場合は、商品ごとに端数処理をせず、税率ごとに合計してから1回だけ端数処理をします。",
  "lesson.consumption-tax.limits.title": "前提と適用範囲",
  "lesson.consumption-tax.limits.body":
    "1つの価格に1つの税率を適用します。商品がどの税率に当たるかの判定、申告や納付の税額計算、経過措置、非課税や免税の取引は扱いません。端数の扱いは店舗によって違います。学習用の概算で、税務の助言ではありません。",
  "lesson.consumption-tax.faq.q":
    "1円未満の端数は、切り捨てないといけませんか？",
  "lesson.consumption-tax.faq.a":
    "いいえ。切り捨て、四捨五入、切り上げのどれにするかは事業者が決められます。適格請求書（インボイス）では、1枚につき税率ごとに1回だけ端数処理をします。",
  "lesson.consumption-tax.sources.title": "計算方法と参考資料",
  "lesson.consumption-tax.sources.body":
    "税率は国税庁「No.6303 消費税および地方消費税の税率」：https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6303.htm 。端数処理は「No.6371 端数計算」：https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6371.htm 。2027年4月からの引き下げは「消費税率引下げ特設サイト」：https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/zeiritsuhikisage.htm 。いずれも2026年12月20日に確認しました。上の例は、式を確かめるための独立した検証例です。",
  "lesson.consumption-tax.example.1": "税抜1,000円に10%を加える",
  "lesson.consumption-tax.example.2": "税込1,080円から8%の消費税を除く",
  "lesson.consumption-tax.example.3": "税抜198円に8%を加え、端数を切り捨てる",
  "lesson.consumption-tax.example.4":
    "2027年4月以降の飲食料品（税抜1,000円、1%）",
} satisfies Record<keyof typeof en, string>;
