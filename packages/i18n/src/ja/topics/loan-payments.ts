import type { messages as en } from "../../topics/loan-payments";

export const messages = {
  "unit.usd": "円",
  "unit.percent": "パーセント（%）",
  "loan-payments.operation.amortize": "固定金利ローンの返済額を試算する",
  "loan-payments.field.principal": "借入額",
  "loan-payments.field.annualRate": "年利",
  "loan-payments.field.months": "返済期間",
  "loan-payments.unit.months": "月数（か月）",
  "loan-payments.ui.regular-payment": "毎月の返済額",
  "loan-payments.ui.final-payment": "最終回の返済額",
  "loan-payments.ui.total-interest": "利息合計",
  "loan-payments.ui.total-paid": "返済総額",
  "loan-payments.ui.principal": "借入額",
  "loan-payments.ui.apr-disclosure":
    "入力するのは名目年利です。手数料や保険料は含まないため、諸費用込みの実質年率とは異なる場合があります。",
  "loan-payments.ui.schedule.heading": "返済予定表（{count}か月）",
  "loan-payments.ui.schedule.month": "月",
  "loan-payments.ui.schedule.payment": "返済額",
  "loan-payments.ui.schedule.interest": "利息",
  "loan-payments.ui.schedule.principal": "元金",
  "loan-payments.ui.schedule.balance": "残高",
  "loan-payments.working.summary":
    "P = {principal}、i = {annualRate}% ÷ 12、N = {months}：M = P × i ÷ (1 − (1 + i)^−N) = 月あたり {payment}。最終回の返済額は {finalPayment}、利息合計は {interest} です。",
  "loan-payments.visual.caption": "返済額の内訳",
  "loan-payments.visual.summary":
    "棒グラフは返済総額 {total} を、借入額 {principal} と利息 {interest} に分けて示します。",
  "loan-payments.visual.description":
    "返済総額を借入額と利息に分け、月ごとの返済予定表を表示します。",
  "loan-payments.visual.alternative":
    "棒グラフは返済総額に占める借入額と利息を示します。月ごとの返済予定表には返済額、利息分、元金分、残高が表示され、最終残高は0円になります。",
  "loan-payments.error.invalid-principal": "有効な借入額を入力してください。",
  "loan-payments.error.negative-principal": "借入額に負の値は指定できません。",
  "loan-payments.error.zero-principal": "借入額は0より大きくしてください。",
  "loan-payments.error.fractional-cent-principal":
    "借入額は1円単位の整数で入力してください。",
  "loan-payments.error.principal-out-of-range":
    "借入額が対応する金額の範囲を超えています。",
  "loan-payments.error.invalid-rate": "有効な年利を入力してください。",
  "loan-payments.error.rate-out-of-range":
    "年利は0%以上100%以下で指定してください。",
  "loan-payments.error.invalid-months":
    "返済期間は1～1200か月の整数で入力してください。",
  "loan-payments.error.non-amortizing-payment":
    "1円単位に丸めた返済額では元金が減らないため、返済予定表を作成できません。",
  "loan-payments.error.unrepresentable-schedule":
    "この期間では、1円単位の毎月返済で最終月に完済する予定表を作成できません。",
  "loan-payments.error.output-overflow":
    "返済額または返済予定表の合計が対応する金額の範囲を超えています。",
  "lesson.loan-payments.unit.months": "か月",
  "lesson.loan-payments.intro.title": "固定金利ローンの返済のしくみ",
  "lesson.loan-payments.intro.body":
    "元利均等返済では、毎月の返済額を同じにして、その月の利息を払い、残りを元金の返済にあてます。残高が大きい初期は利息分が多く、元金が減るにつれて利息分も減ります。この計算機は名目固定金利の毎月返済を試算するもので、融資の申込みや借入費用の全体を示すものではありません。",
  "lesson.loan-payments.formula.payment":
    "M = P × i / (1 − (1 + i)^−N)、i = R/1200。R = 0 の場合は M = P/N",
  "lesson.loan-payments.variable.principal": "最初の借入額",
  "lesson.loan-payments.variable.monthly-rate":
    "小数で表した月利。R はパーセント表示の年利で、i = R/1200",
  "lesson.loan-payments.variable.months": "毎月の返済回数",
  "lesson.loan-payments.variable.regular-payment":
    "1円単位に丸める前の毎月返済額",
  "lesson.loan-payments.example.zero-rate": "1万円を年利0%、3か月で返済",
  "lesson.loan-payments.example.one-month": "10万円を年利12%、1か月で返済",
  "lesson.loan-payments.example.amortization": "100万円を年利12%、12か月で返済",
  "lesson.loan-payments.schedule.title": "返済予定表の読み方",
  "lesson.loan-payments.schedule.body":
    "年金現価の式から毎月の返済額を求めます。返済予定表では、各月の利息を1円単位に丸め、返済額のうち元金にあてる分を前月末の残高から差し引きます。最終回には残額をすべて返済します。返済総額と利息合計は、この予定表の各行を合計した値です。",
  "lesson.loan-payments.settlement.title": "最終回の返済額が異なる理由",
  "lesson.loan-payments.settlement.body":
    "計算上の毎月返済額には、通常1円未満の端数があります。毎月の返済額と利息を1円単位に丸めると残高にわずかな差が生じるため、最終回で残高とその月の利息をちょうど払い終えるように調整します。元金が減らない予定表や、最終月より前に完済してしまう予定表は作成しません。",
  "lesson.loan-payments.assumptions.title": "対象範囲と制限",
  "lesson.loan-payments.assumptions.body":
    "借入額は1円単位の正の金額、年利は0%から100%までの固定金利、期間は1～1200か月です。月利は年利を12で割ります。毎月1回返済し、手数料、ボーナス返済、繰上返済、変動金利、保険料はないものとします。端数の扱いは金融機関によって違うため、実際の返済額とは数円ずれることがあります。この試算は金融機関の見積もりではありません。",
  "lesson.loan-payments.faq.zero.q": "金利が0%の場合はどうなりますか？",
  "lesson.loan-payments.faq.zero.a":
    "丸める前の返済額は、借入額を月数で割った額です。1円単位に丸めて余った分は最終回に加えます。1万円を3か月で返済する例では、3,333円、3,333円、3,334円となります。",
  "lesson.loan-payments.faq.final.q":
    "最終回の返済額が毎回同じではないのはなぜですか？",
  "lesson.loan-payments.faq.final.a":
    "毎月の返済額と利息を1円単位に丸めるため、わずかな差が残ることがあります。最終回は、残高と最終月の利息を合わせた額に調整します。予定表の最終残高は必ず0円です。",
  "lesson.loan-payments.faq.apr.q": "入力する年利は実質年率ですか？",
  "lesson.loan-payments.faq.apr.a":
    "名目の年利で、毎月の計算では12で割ります。手数料などを含めた実質年率が表示されている場合は、契約書で利率と手数料の内訳を確認してください。",
  "lesson.loan-payments.sources.title": "式と参考資料",
  "lesson.loan-payments.sources.body":
    "借入額P、月利 i = R/1200、月数Nとして、元利均等返済の式 M = P × i / (1 − (1 + i)^−N) を使います。金利0%の場合の返済額は P/N です。毎月の利息は四捨五入で1円単位にし、最終回に残高を完済します。返済額が利息と元金に分かれる仕組みの解説は、米国消費者金融保護局（CFPB）を参照してください：https://www.consumerfinance.gov/ask-cfpb/what-is-amortization-and-how-could-it-affect-my-auto-loan-en-771/ 。",
} satisfies Record<keyof typeof en, string>;
