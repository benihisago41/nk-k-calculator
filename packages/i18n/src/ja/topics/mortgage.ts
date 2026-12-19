import type { messages as en } from "../../topics/mortgage";

export const messages = {
  "unit.usd": "円",
  "unit.percent": "パーセント（%）",
  "finance.money": "¥{amount}",
  "finance.money.negative": "−¥{amount}",
  "finance.percent": "{value}%",
  "mortgage.operation.amortize": "毎月の返済額",
  "mortgage.field.homePrice": "住宅価格",
  "mortgage.field.downPayment": "頭金",
  "mortgage.field.annualRate": "金利（年）",
  "mortgage.field.years": "返済期間",
  "mortgage.field.propertyTax": "固定資産税・都市計画税",
  "mortgage.field.homeInsurance": "火災保険料・地震保険料",
  "mortgage.field.hoa": "管理費・修繕積立金",
  "mortgage.unit.years": "年数（年）",
  "mortgage.unit.per-year": "1年あたりの金額（円/年）",
  "mortgage.unit.per-month": "1か月あたりの金額（円/月）",
  "mortgage.ui.regular-payment": "毎月の元金と利息",
  "mortgage.ui.total-monthly": "毎月の合計負担額",
  "mortgage.ui.principal-interest": "元金と利息",
  "mortgage.ui.loan-amount": "借入額",
  "mortgage.ui.loan-amount.value": "{loan}（頭金 {percent}）",
  "mortgage.ui.final-payment": "最終回の返済額",
  "mortgage.ui.total-interest": "利息合計",
  "mortgage.ui.total-paid": "ローン返済総額",
  "mortgage.ui.term": "完済まで",
  "mortgage.ui.term.years": "{years}年",
  "mortgage.ui.apr-disclosure":
    "税金、保険料、管理費などは入力した見積額を使い、年額は12か月に均等に分けます。元金と利息だけを見る場合は空欄にしてください。保証料、団体信用生命保険料、事務手数料、登記費用などは含みません。金融の助言ではありません。",
  "mortgage.ui.schedule.heading": "年ごとの返済予定表（{years}年）",
  "mortgage.ui.schedule.year": "年",
  "mortgage.ui.schedule.interest": "利息",
  "mortgage.ui.schedule.principal": "元金",
  "mortgage.ui.schedule.balance": "残高",
  "mortgage.visual.caption": "返済額に占める利息",
  "mortgage.visual.principal": "借入額",
  "mortgage.visual.interest": "利息",
  "mortgage.visual.summary":
    "返済期間中の返済総額は {total} です。内訳は借入額 {principal}、利息 {interest} です。",
  "mortgage.visual.monthly.caption": "毎月の負担額の内訳",
  "mortgage.visual.monthly.tax": "固定資産税・都市計画税",
  "mortgage.visual.monthly.insurance": "火災保険料・地震保険料",
  "mortgage.visual.monthly.hoa": "管理費・修繕積立金",
  "mortgage.visual.monthly.summary":
    "毎月の負担額は合計 {total} です。元金と利息 {payment}、税金 {tax}、保険料 {insurance}、管理費・修繕積立金 {hoa} です。",
  "mortgage.working.loan":
    "借入額：住宅価格 ¥{homePrice} − 頭金 ¥{downPayment} = ¥{loan}。",
  "mortgage.working.payment":
    "年利 {annualRate}%、返済期間 {years}年で ¥{loan} を借りると、元金と利息として毎月 ¥{payment} を{months}回返済します。",
  "mortgage.working.final-payment":
    "毎月の金額を1円単位に丸めるため差額が生じ、最終回の返済額は ¥{finalPayment} です。",
  "mortgage.working.totals":
    "返済予定表を合計すると、返済総額は ¥{totalPaid}、うち利息は ¥{interest} です。",
  "mortgage.working.costs":
    "毎月の費用：税金 ¥{propertyTax} ÷ 12 = ¥{monthlyTax}、保険料 ¥{homeInsurance} ÷ 12 = ¥{monthlyInsurance}。",
  "mortgage.working.total-monthly":
    "毎月の合計負担額：¥{payment} + ¥{monthlyTax} + ¥{monthlyInsurance} + 管理費・修繕積立金 ¥{hoa} = ¥{totalMonthly}。",
  "mortgage.visual.description":
    "棒グラフは、1円単位で計算した返済予定表の合計を借入額と利息に分けて示します。税金、保険料、管理費などを入力すると、毎月の負担額も内訳ごとに表示します。",
  "mortgage.visual.alternative":
    "借入額、利息合計、返済総額を正確な円の額で示します。毎月の内訳と、利息・元金・残高を記した年ごとの予定表も表示し、最終残高は0円になります。",
  "mortgage.error.invalid-home-price": "有効な住宅価格を入力してください。",
  "mortgage.error.negative-home-price": "住宅価格に負の値は指定できません。",
  "mortgage.error.zero-home-price": "住宅価格は0より大きくしてください。",
  "mortgage.error.fractional-cent-home-price":
    "住宅価格は1円単位の整数で入力してください。",
  "mortgage.error.home-price-out-of-range":
    "住宅価格が対応する金額の範囲を超えています。",
  "mortgage.error.invalid-down-payment": "有効な頭金を入力してください。",
  "mortgage.error.negative-down-payment": "頭金に負の値は指定できません。",
  "mortgage.error.fractional-cent-down-payment":
    "頭金は1円単位の整数で入力してください。",
  "mortgage.error.down-payment-out-of-range":
    "頭金が対応する金額の範囲を超えています。",
  "mortgage.error.down-payment-not-below-price":
    "頭金は住宅価格より少なくしてください。住宅価格以上では借入がありません。",
  "mortgage.error.invalid-rate": "有効な年利を入力してください。",
  "mortgage.error.rate-out-of-range": "金利は0～100%で入力してください。",
  "mortgage.error.invalid-years":
    "返済期間は1～100年の整数で入力してください。",
  "mortgage.error.invalid-property-tax":
    "年間の税額を入力するか、空欄にしてください。",
  "mortgage.error.negative-property-tax": "税額に負の値は指定できません。",
  "mortgage.error.fractional-cent-property-tax":
    "税額は1円単位の整数で入力してください。",
  "mortgage.error.property-tax-out-of-range":
    "税額が対応する金額の範囲を超えています。",
  "mortgage.error.invalid-home-insurance":
    "年間の保険料を入力するか、空欄にしてください。",
  "mortgage.error.negative-home-insurance": "保険料に負の値は指定できません。",
  "mortgage.error.fractional-cent-home-insurance":
    "保険料は1円単位の整数で入力してください。",
  "mortgage.error.home-insurance-out-of-range":
    "保険料が対応する金額の範囲を超えています。",
  "mortgage.error.invalid-hoa":
    "毎月の管理費・修繕積立金を入力するか、空欄にしてください。",
  "mortgage.error.negative-hoa": "管理費・修繕積立金に負の値は指定できません。",
  "mortgage.error.fractional-cent-hoa":
    "管理費・修繕積立金は1円単位の整数で入力してください。",
  "mortgage.error.hoa-out-of-range":
    "管理費・修繕積立金が対応する金額の範囲を超えています。",
  "mortgage.error.non-amortizing-payment":
    "1円単位に丸めた返済額では借入残高が減らないため、完済できません。",
  "mortgage.error.unrepresentable-schedule":
    "この期間では、1円単位の毎月返済で最終月に完済する予定表を作成できません。",
  "mortgage.error.output-overflow":
    "返済額または予定表の合計が対応する金額の範囲を超えています。",
  "lesson.mortgage.unit.months": "か月",
  "lesson.mortgage.intro.title": "固定金利の住宅ローンの返済のしくみ",
  "lesson.mortgage.intro.body":
    "住宅価格から頭金を差し引いた額を借り入れます。元利均等返済の固定金利ローンでは、返済期間を通じて元金と利息の合計を毎月同じ額で返します。残高が大きい初期は利息の割合が高く、残高が減るにつれて元金の割合が増えます。このほかに固定資産税や火災保険料、マンションでは管理費・修繕積立金がかかるため、毎月の実際の負担は元金と利息だけの場合より多くなります。",
  "lesson.mortgage.formula.payment":
    "P = 住宅価格 − 頭金、M = P × i / (1 − (1 + i)^−N)、i = R/1200、N = 12 × 年数。R = 0 の場合は M = P/N",
  "lesson.mortgage.variable.principal":
    "借入額：住宅価格から頭金を差し引いた額",
  "lesson.mortgage.variable.monthly-rate":
    "小数で表した月利。R はパーセント表示の年利で、i = R/1200",
  "lesson.mortgage.variable.months": "毎月の返済回数。返済期間1年につき12回",
  "lesson.mortgage.variable.regular-payment":
    "1円単位に丸める前の毎月の元金と利息",
  "lesson.mortgage.formula.total.title": "毎月の合計負担額",
  "lesson.mortgage.formula.total.body":
    "毎月の合計負担額 = M + 税金 ÷ 12 + 保険料 ÷ 12 + 管理費・修繕積立金。固定資産税・都市計画税と保険料は年額で入力し、それぞれ12で割って1円単位に丸めます。管理費・修繕積立金は月額です。該当しない場合や別に考える場合は空欄にしてください。",
  "lesson.mortgage.example.typical": "例：3,500万円、年利1.5%、35年",
  "lesson.mortgage.example.costs": "例：税金、保険料、管理費などを加える",
  "lesson.mortgage.example.fifteen": "例：同じローンを25年で返済",
  "lesson.mortgage.example.one-year": "例：10万円、年利12%、1年",
  "lesson.mortgage.example.typical.body":
    "4,000万円の住宅に500万円の頭金を入れると、借入額は3,500万円です。年利1.5%、35年では、元金と利息の月額は107,165円、返済総額に含まれる利息は約1,001万円です。",
  "lesson.mortgage.example.costs.body":
    "同じローンに、年12万円の税金、年24,000円の保険料、月20,000円の管理費・修繕積立金を加えます。税金は月10,000円、保険料は月2,000円となり、毎月の合計は139,165円です。",
  "lesson.mortgage.example.one-year.body":
    "少額のローンでは1円単位の丸めがよくわかります。8,885円を12回払うと1円多くなるため、最終回は8,884円、返済総額は106,619円です。",
  "lesson.mortgage.example.fifteen.body":
    "期間を25年に短くすると月額は139,978円に上がりますが、利息合計は10,009,066円から6,993,293円に減ります。",
  "lesson.mortgage.schedule.title": "返済予定表の読み方",
  "lesson.mortgage.schedule.body":
    "式で求めた毎月の返済額を1円単位に丸めます。予定表では、毎月の利息を1円単位に丸め、返済額のうち元金にあてる分を残高から差し引き、最終回で残額を完済します。返済総額と利息合計は、この予定表の各行の合計です。",
  "lesson.mortgage.settlement.title": "最終回の返済額が異なる理由",
  "lesson.mortgage.settlement.body":
    "計算上の返済額には、通常1円未満の端数があります。毎月の返済額と利息を丸めると残高にわずかな差が出るため、最終回の返済額を調整し、残高と当月の利息を払い終えます。残高が減らない場合や、最終月より前に完済する場合は、予定表を作成しません。",
  "lesson.mortgage.assumptions.title": "対象範囲と制限",
  "lesson.mortgage.assumptions.body":
    "住宅価格は1円単位の正の金額、頭金は0円以上で住宅価格未満、年利は0～100%の固定金利、返済期間は1～100年の整数です。毎月1回の元利均等返済で、ボーナス返済、繰上返済、金利の変更はないものとします。変動金利型や元金均等返済、住宅ローン減税は計算しません。税金、保険料、管理費などは入力額が続くと仮定しますが、実際の金額は変わります。保証料、団体信用生命保険料、事務手数料、登記費用なども含みません。端数の扱いは金融機関によって違います。学習用の概算で、金融機関の見積もりや、金融・税務・投資の助言ではありません。",
  "lesson.mortgage.faq.term.q": "返済期間は短いほうがよいですか？",
  "lesson.mortgage.faq.term.a":
    "期間を短くすると、毎月の返済額は上がりますが、利息の総額は減ります。長くすると、毎月の返済額は下がりますが、利息の総額は増えます。同じ金利で年数だけを変えて比べ、家計に無理のない返済額かどうかを確かめてください。",
  "lesson.mortgage.faq.down.q": "頭金は返済額にどう影響しますか？",
  "lesson.mortgage.faq.down.a":
    "頭金を増やした分だけ借入額が減り、元金と利息の返済額も借入額に比例して減ります。頭金の割合によって金利や保証の条件が変わることもあるため、金融機関に確認してください。",
  "lesson.mortgage.faq.zero.q": "金利が0%の場合はどうなりますか？",
  "lesson.mortgage.faq.zero.a":
    "借入額を返済月数で割り、1円単位に丸めます。余った端数は最終回に加えます。年利0%、1年返済の120万円のローンは、毎月10万円を12回返済します。",
  "lesson.mortgage.faq.apr.q": "変動金利のローンにも使えますか？",
  "lesson.mortgage.faq.apr.a":
    "現在の金利が最後まで変わらないと仮定した場合の目安にはなります。将来の金利の変更は反映しないため、金利を1%高くした場合なども試して、返済額の変わり方を確かめてください。",
  "lesson.mortgage.sources.title": "計算式と参考資料",
  "lesson.mortgage.sources.body":
    "借入額P、月利 i = R/1200、返済月数Nを用いる元利均等返済の式 M = P × i / (1 − (1 + i)^−N) を使用します。金利0%では返済額はP/Nです。毎月の利息は四捨五入で1円単位にし、最終回の支払いで残高を完済します。長期固定金利の住宅ローンについては、住宅金融支援機構の情報を参照してください：https://www.jhf.go.jp/ 。",
} satisfies Record<keyof typeof en, string>;
