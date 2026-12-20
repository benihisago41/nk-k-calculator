import type { messages as en } from "../../topics/japan-income-tax";
import { japanTax } from "../japan-payroll";

export const messages = {
  ...japanTax,
  "japan-income-tax.operation.income-tax-year": "1年分の所得税",
  "japan-income-tax.answer.income-tax-year": "1年分の所得税（概算）",
  "japan-income-tax.working.base":
    "所得税 = {taxable}円 × {rate}% − {less}円 = {base}円。",
  "japan-income-tax.working.total":
    "復興特別所得税などを加える：{base}円 × 102.1% → {tax}円（100円未満は切り捨て）。",
  "japan-income-tax.visual.caption": "年収のうち、税金がかかる部分",
  "japan-income-tax.visual.pay": "年収",
  "japan-income-tax.visual.outside": "給与所得控除",
  "japan-income-tax.visual.deducted": "所得控除",
  "japan-income-tax.visual.taxable": "課税所得",
  "japan-income-tax.visual.net": "給与所得（控除後の金額）",
  "japan-income-tax.visual.rate": "かかる税率（最も高い区分）",
  "japan-income-tax.visual.share": "年収に対する税額の割合",
  "japan-income-tax.visual.summary":
    "年収 {pay} のうち、課税されるのは {taxable} で、所得税は {tax} です。",
  "japan-income-tax.visual.note":
    "令和8年分・令和9年分の制度（2026年12月20日時点の公表内容）による概算です。",
  "japan-income-tax.visual.description":
    "年収を、給与所得控除、所得控除、課税所得に分けて1本の帯で示します。",
  "japan-income-tax.visual.alternative":
    "それぞれの額、税率、税額は、帯の下に正確な数値で示します。",
  "japan-income-tax.error.invalid-field":
    "年収は1円以上、そのほかの金額は0円以上を、1円単位で入力してください。人数はそれぞれ0～20人です。",
  "japan-income-tax.symbol.tax": "所得税（復興特別所得税などを含む）",
  "japan-income-tax.symbol.income": "給与所得控除を引いた後の所得",
  "japan-income-tax.symbol.deductions": "所得控除の合計",
  "japan-income-tax.symbol.rate": "税率（5～45%）",
  "japan-income-tax.symbol.less": "速算表の控除額",
  "lesson.japan-income-tax.intro.title": "給与にかかる所得税",
  "lesson.japan-income-tax.intro.body":
    "所得税は、年収そのものではなく、年収からいくつかの控除を引いた残りにかかります。令和8年分と令和9年分は、給与所得控除が最低74万円、基礎控除が最大104万円です。そのため、ひとり暮らしなどで扶養する家族がいない人は、年収178万円まで所得税がかかりません。",
  "lesson.japan-income-tax.method.title": "控除を2回引いてから、税率をかける",
  "lesson.japan-income-tax.method.body":
    "まず、年収から給与所得控除を引きます。年収660万円未満では、国の表に合わせて4,000円ごとの段階で計算します。次に、社会保険料、基礎控除、配偶者控除、扶養控除などを引き、1,000円未満を切り捨てます。これが課税所得です。速算表の税率をかけて控除額を引き、最後に復興特別所得税など2.1%分を加えて、100円未満を切り捨てます。",
  "lesson.japan-income-tax.formula": "T = ((I − D) × r − k) × 102.1%",
  "lesson.japan-income-tax.mistakes.title": "よくある間違い",
  "lesson.japan-income-tax.mistakes.body":
    "高い税率がかかるのは、区分の境目を超えた部分だけです。税率の区分が上がっただけで、手元に残る額が減ることはありません。所得税がかからない通勤手当は、年収に含めません。16歳未満の子どもに扶養控除はありませんが、年収850万円を超える人の所得金額調整控除では数えます。年齢は、その年の12月31日時点で数えます。",
  "lesson.japan-income-tax.limits.title": "前提と適用範囲",
  "lesson.japan-income-tax.limits.body":
    "収入が給与だけの人のための概算です。配偶者特別控除、特定親族特別控除、障害者控除、ひとり親控除、寡婦控除、勤労学生控除、70歳以上の家族の加算は計算しません。これらの額や生命保険料控除などの額がわかるときは、合計を「その他の所得控除の合計」に入れてください。住宅ローン控除、ふるさと納税、副業、年金、退職金は扱いません。毎月の給与から引かれる額は別の税額表で決まり、年末調整で精算されます。正確な額は、勤務先か税務署に確かめてください。",
  "lesson.japan-income-tax.faq.q": "1年間の社会保険料は、どこでわかりますか？",
  "lesson.japan-income-tax.faq.a":
    "源泉徴収票の「社会保険料等の金額」に書かれています。今年の分は、給与明細の額を合計するか、このサイトの「社会保険料計算」で見積もってください。",
  "lesson.japan-income-tax.sources.title": "計算方法と参考資料",
  "lesson.japan-income-tax.sources.body":
    "いずれも国税庁の資料です。給与所得控除：https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm 。所得金額調整控除：https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm 。基礎控除：https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm 。配偶者控除：https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm 。扶養控除：https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm 。税率：https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm 。復興特別所得税と防衛特別所得税：https://www.nta.go.jp/publication/pamph/gensen/2026kaisei.pdf 。2026年12月20日に確認しました。",
  "lesson.japan-income-tax.example.1": "扶養なし・年収500万円",
  "lesson.japan-income-tax.example.2": "配偶者と17歳の子・年収500万円",
  "lesson.japan-income-tax.example.3": "20歳の子・年収1,000万円",
  "lesson.japan-income-tax.example.4": "扶養なし・年収178万円（税額0円）",
} satisfies Record<keyof typeof en, string>;
