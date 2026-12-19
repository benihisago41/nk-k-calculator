import type { messages as en } from "../../topics/tip-splitting";

export const messages = {
  "unit.usd": "円",
  "unit.percent": "パーセント（%）",
  "lesson.tip-splitting.unit.people": "人",
  "tip-splitting.operation.split": "会計を人数で分ける",
  "tip-splitting.field.subtotal": "会計額",
  "tip-splitting.field.tipRate": "サービス料・チップの率",
  "tip-splitting.field.people": "人数",
  "tip-splitting.ui.presets": "加える率（なしの場合は0%）",
  "tip-splitting.ui.per-person": "1人あたりの支払額",
  "tip-splitting.ui.leftover-one":
    "合計が {total} になるよう、1人が {extraShare} を支払います。",
  "tip-splitting.ui.leftover-many":
    "合計が {total} になるよう、{extraCount}人が {extraShare} を支払います。",
  "tip-splitting.ui.tip-amount": "サービス料・チップ",
  "tip-splitting.ui.total-bill": "合計",
  "tip-splitting.ui.bill": "会計額",
  "tip-splitting.ui.people": "人数",
  "tip-splitting.ui.each": "1人あたり",
  "tip-splitting.working.summary":
    "{subtotal} + サービス料・チップ {tipRate}%（{tip}）= {people}人分の合計 {total}",
  "tip-splitting.working.even": "{total} ÷ {people}人 = 1人あたり {baseShare}",
  "tip-splitting.working.uneven":
    "{total} ÷ {people}人では割り切れません：{baseCount}人 × {baseShare} + {extraCount}人 × {extraShare} = {total}",
  "tip-splitting.working.single": "1人が合計 {total} を支払います。",
  "tip-splitting.visual.caption": "合計の内訳と1人分",
  "tip-splitting.visual.summary":
    "棒グラフは合計 {total} を会計額 {subtotal} とサービス料・チップ {tip} に分けて示します。{people}人で分けると1人あたり {share} です。",
  "tip-splitting.visual.description":
    "合計を会計額とサービス料・チップに分けたあと、人数で割った内訳を表示します。",
  "tip-splitting.visual.alternative":
    "棒グラフは合計に占める会計額とサービス料・チップを示し、その下に1人分の金額を表示します。1円単位で割り切れない場合は、一部の人が1円多く支払い、全員分の合計がちょうど一致するようにします。",
  "tip-splitting.error.invalid-subtotal": "有効な会計額を入力してください。",
  "tip-splitting.error.negative-subtotal": "会計額に負の値は指定できません。",
  "tip-splitting.error.fractional-cent-subtotal":
    "会計額は1円単位の整数で入力してください。",
  "tip-splitting.error.subtotal-out-of-range":
    "会計額が対応する金額の範囲を超えています。",
  "tip-splitting.error.invalid-rate": "有効な率を入力してください。",
  "tip-splitting.error.rate-out-of-range":
    "率は0%以上1000%以下で指定してください。",
  "tip-splitting.error.invalid-people":
    "人数は1～10000の整数で入力してください。",
  "tip-splitting.error.output-overflow":
    "合計が対応する金額の範囲を超えています。",
  "lesson.tip-splitting.intro.title": "会計を割り勘にする",
  "lesson.tip-splitting.intro.body":
    "会計額を人数で分け、1人あたりの支払額を求めます。会計にサービス料が別に加わる場合や、海外でチップを払う場合は、率を入力すると合計に加えてから分けます。会計額に税金やサービス料がすでに含まれているかどうかは判断しません。",
  "lesson.tip-splitting.formula.split":
    "T = S × p/100（1円単位に四捨五入）、G = S + T、G = q × N + r",
  "lesson.tip-splitting.variable.subtotal": "入力した会計額",
  "lesson.tip-splitting.variable.rate":
    "パーセントで表したサービス料・チップの率",
  "lesson.tip-splitting.variable.tip": "1円単位に丸めたサービス料・チップの額",
  "lesson.tip-splitting.variable.people": "人数（1以上の整数）",
  "lesson.tip-splitting.variable.total": "会計額とサービス料・チップの合計",
  "lesson.tip-splitting.example.remainder":
    "10,000円にサービス料10%を加えて3人で分ける",
  "lesson.tip-splitting.example.even":
    "10,000円に20%のチップを加えて4人で分ける",
  "lesson.tip-splitting.example.zero": "12,800円をサービス料なしで4人で分ける",
  "lesson.tip-splitting.allocation.title": "割り切れない1円の分け方",
  "lesson.tip-splitting.allocation.body":
    "合計Gを人数Nで割り、整数の商q（基本の1人分）と余りrを求めます。N − r 人はq円、残りのr人はq + 1円を支払います。2つのグループの人数と金額を表示し、全員分を足すと合計とぴったり一致します。",
  "lesson.tip-splitting.rounding.title": "丸めは一度だけ",
  "lesson.tip-splitting.rounding.body":
    "会計額と率からサービス料・チップを計算し、四捨五入で一度だけ1円単位に丸めます。その額を会計額に加えてから人数で分けるため、合計が1円でも増えたり減ったりすることはありません。店舗によっては端数の切り捨てなど、丸め方が違う場合があります。",
  "lesson.tip-splitting.assumptions.title": "前提と制限",
  "lesson.tip-splitting.assumptions.body":
    "会計額は0円以上の1円単位、率は0%～1000%、人数は1～10000人です。率は入力した会計額だけに掛けます。消費税、手数料、すでに含まれるサービス料は推測しません。多く払う人を決めたり、100円単位でまとめたりする機能はありません。",
  "lesson.tip-splitting.faq.remainder.q":
    "1人あたりの金額が違う場合があるのはなぜですか？",
  "lesson.tip-splitting.faq.remainder.a":
    "合計を人数で割り切れないことがあるためです。余った分は1円ずつ一部の人に加え、合計をぴったり合わせます。何人がいくら払うかを両方表示します。",
  "lesson.tip-splitting.faq.tax.q": "消費税も計算に含まれますか？",
  "lesson.tip-splitting.faq.tax.a":
    "いいえ。入力した会計額をそのまま使います。レシートの税込合計を入力すれば、税込の金額で分けられます。",
  "lesson.tip-splitting.faq.included.q":
    "サービス料がすでに会計に含まれている場合は？",
  "lesson.tip-splitting.faq.included.a":
    "率を0%にしてください。サービス料込みの合計額を入力すれば、二重に加えずに分けられます。",
  "lesson.tip-splitting.sources.title": "丸めと分け方の方針",
  "lesson.tip-splitting.sources.body":
    "サービス料やチップの習慣は店や国によって違うため、この計算機は特定の率をすすめません。サービス料・チップを一度だけ1円単位に丸め、割り切れない分は1円ずつ割り当てて、合計を正確に保ちます。",
} satisfies Record<keyof typeof en, string>;
