import type { messages as en } from "../../topics/take-home-pay";
import { japanHousehold, japanPayroll } from "../japan-payroll";

export const messages = {
  ...japanPayroll,
  ...japanHousehold,
  "take-home-pay.operation.kyokai-year": "協会けんぽ",
  "take-home-pay.operation.union-year": "健康保険組合など",
  "take-home-pay.field.monthly": "月給（額面）",
  "take-home-pay.field.bonus": "賞与1回の額（額面）",
  "take-home-pay.field.times": "賞与の回数（年0～3回）",
  "take-home-pay.unit.times": "回",
  "take-home-pay.answer.kyokai-year": "1年間の手取り（概算）",
  "take-home-pay.answer.union-year": "1年間の手取り（概算）",
  "take-home-pay.working.gross":
    "年収 = 月給{monthly}円 × 12 + 賞与{bonus}円 × {times}回 = {gross}円。",
  "take-home-pay.working.insurance":
    "社会保険料 = 月{perMonth}円 × 12 + 賞与の分{onBonuses}円 = {insurance}円。",
  "take-home-pay.working.income-tax":
    "所得税：給与所得{net}円、課税所得{taxable}円から、{tax}円。",
  "take-home-pay.working.resident-tax":
    "住民税：給与所得{net}円、課税所得{taxable}円から、{tax}円。",
  "take-home-pay.working.total":
    "手取り = 年収{gross}円 − 社会保険料{insurance}円 − 所得税{incomeTax}円 − 住民税{residentTax}円 = {takeHome}円。",
  "take-home-pay.visual.caption": "年収の行き先",
  "take-home-pay.visual.gross": "年収（額面）",
  "take-home-pay.visual.take-home": "手取り",
  "take-home-pay.visual.insurance": "社会保険料",
  "take-home-pay.visual.income-tax": "所得税",
  "take-home-pay.visual.resident-tax": "住民税",
  "take-home-pay.visual.per-month": "12か月の平均（賞与込み）",
  "take-home-pay.visual.share": "手取りの割合",
  "take-home-pay.visual.withheld": "引かれる額の合計",
  "take-home-pay.visual.summary":
    "年収 {gross} のうち、手取りは {takeHome} です。12か月で平均すると {perMonth} です。",
  "take-home-pay.visual.note":
    "令和8年度の保険料率と令和8年分の税制（2026年12月20日時点の公表内容）による概算です。毎月の給与明細の額とは一致しません。",
  "take-home-pay.visual.description":
    "年収を、手取り、社会保険料、所得税、住民税に分けて1本の帯で示します。",
  "take-home-pay.visual.alternative":
    "それぞれの額と年収に対する割合は、帯の下に正確な数値で示します。",
  "take-home-pay.error.invalid-field":
    "月給は1円以上、賞与は0円以上を、1円単位で入力してください。賞与は0～3回、人数はそれぞれ0～20人、料率は0～20%（小数点以下5桁まで）です。",
  "take-home-pay.symbol.take-home": "1年間の手取り",
  "take-home-pay.symbol.gross": "年収（額面）",
  "take-home-pay.symbol.insurance": "社会保険料の本人負担分",
  "take-home-pay.symbol.income-tax": "所得税（復興特別所得税などを含む）",
  "take-home-pay.symbol.resident-tax": "住民税（森林環境税を含む）",
  "lesson.take-home-pay.intro.title": "額面から手取りまで",
  "lesson.take-home-pay.intro.body":
    "会社などで働く人の給与からは、社会保険料、所得税、住民税の3つが引かれます。この計算機は、賞与を含めた1年分でそれぞれを計算し、残る額を示します。年収400万～700万円で扶養する家族がいない39歳以下の人なら、手取りは額面の75～80%ほどです。",
  "lesson.take-home-pay.method.title": "社会保険料が先、税金が後",
  "lesson.take-home-pay.method.body":
    "社会保険料を、月給と賞与のそれぞれで計算し、1年分を合計します。社会保険料は税金を計算するときに所得から引くため、先に求めます。次に、同じ年収と家族の条件で、所得税と住民税を計算します。控除の額と税率は2つの税で違います。それぞれの詳しい計算は「社会保険料計算」「所得税計算」「住民税計算」で確かめられます。",
  "lesson.take-home-pay.formula": "N = G − S − I − R",
  "lesson.take-home-pay.mistakes.title": "よくある間違い",
  "lesson.take-home-pay.mistakes.body":
    "12か月の平均には賞与が含まれるため、賞与のない月に振り込まれる額より多くなります。給与明細の所得税は月ごとの税額表で決まり、年末調整で精算されるので、1か月分の明細とは一致しません。通勤手当は月給に含めないでください。多くは所得税がかかりませんが、社会保険料は増えることがあります。",
  "lesson.take-home-pay.limits.title": "前提と適用範囲",
  "lesson.take-home-pay.limits.body":
    "1つの勤務先で働く70歳未満の人が、1年を通して同じ月給で、ほかに収入がない場合の概算です。住民税は、前の年も同じ収入だったものとして計算します。就職した年は実際より多く、収入が減った年は実際より少なく出ます。保険料率は、今の率を12か月分に使います。賞与は、同じ年度の別々の月に支給されるものとします。生命保険料控除、住宅ローン控除、ふるさと納税、配偶者特別控除、特定親族特別控除、組合費や社宅費などの会社独自の控除は含みません。正確な額は、勤務先に確かめてください。",
  "lesson.take-home-pay.faq.q":
    "昇給しても、手取りが思ったほど増えないのはなぜですか？",
  "lesson.take-home-pay.faq.a":
    "社会保険料と税金も、給与に合わせて増えるためです。社会保険料は等級ごとに段階的に変わるので、わずかな昇給でも等級が上がると、保険料の増え方が大きくなることがあります。",
  "lesson.take-home-pay.sources.title": "計算方法と参考資料",
  "lesson.take-home-pay.sources.body":
    "健康保険と介護保険の料率は協会けんぽ：https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/index.html 。厚生年金は日本年金機構：https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html 。雇用保険は厚生労働省：https://www.mhlw.go.jp/content/001692566.pdf 。所得税は国税庁：https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm 。住民税は総務省：https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html 。いずれも2026年12月20日に確認しました。",
  "lesson.take-home-pay.example.1": "月給30万円・賞与50万円が年2回",
  "lesson.take-home-pay.example.2":
    "健康保険組合・賞与なし・配偶者あり・月給30万円",
  "lesson.take-home-pay.example.3":
    "40～64歳・小さな子が1人・月給100万円・賞与300万円が年2回",
} satisfies Record<keyof typeof en, string>;
