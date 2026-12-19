import type { messages as en } from "../../topics/social-insurance";
import { japanPayroll } from "../japan-payroll";

export const messages = {
  ...japanPayroll,
  "social-insurance.operation.kyokai-monthly": "協会けんぽ・月給",
  "social-insurance.operation.kyokai-bonus": "協会けんぽ・賞与",
  "social-insurance.operation.union-monthly": "健康保険組合など・月給",
  "social-insurance.field.monthly": "月給（額面、通勤手当を含む）",
  "social-insurance.field.bonus": "賞与（額面、1回分）",
  "social-insurance.field.prefecture": "協会けんぽの支部（都道府県）",
  "social-insurance.field.age": "年齢",
  "social-insurance.field.business": "勤務先の事業の種類",
  "social-insurance.field.healthRate": "健康保険料率（本人負担分）",
  "social-insurance.field.careRate": "介護保険料率（本人負担分。なければ0）",
  "social-insurance.answer.kyokai-monthly": "1か月の本人負担額（概算）",
  "social-insurance.answer.kyokai-bonus": "賞与1回の本人負担額（概算）",
  "social-insurance.answer.union-monthly": "1か月の本人負担額（概算）",
  "social-insurance.working.base-monthly":
    "月給{pay}円の標準報酬月額は、健康保険が{health}円、厚生年金が{pension}円。",
  "social-insurance.working.base-bonus":
    "賞与{pay}円の標準賞与額は、健康保険が{health}円、厚生年金が{pension}円。",
  "social-insurance.working.health":
    "健康保険料 = {base}円 × {rate}% = {amount}円。",
  "social-insurance.working.health-care":
    "健康保険料と介護保険料 = {base}円 × {rate}% = {amount}円（うち介護保険料{care}円）。",
  "social-insurance.working.support":
    "子ども・子育て支援金 = {base}円 × {rate}% = {amount}円。",
  "social-insurance.working.pension":
    "厚生年金保険料 = {base}円 × {rate}% = {amount}円。",
  "social-insurance.working.employment":
    "雇用保険料 = {base}円 × {rate}% = {amount}円。",
  "social-insurance.working.total":
    "合計 = {total}円。税金を引く前の残り = {pay}円 − {total}円 = {rest}円。",
  "social-insurance.visual.caption": "引かれる保険料の内訳",
  "social-insurance.visual.health": "健康保険",
  "social-insurance.visual.care": "介護保険",
  "social-insurance.visual.support": "子ども・子育て支援金",
  "social-insurance.visual.pension": "厚生年金",
  "social-insurance.visual.employment": "雇用保険",
  "social-insurance.visual.health-base": "標準額（健康保険）",
  "social-insurance.visual.pension-base": "標準額（厚生年金）",
  "social-insurance.visual.rest": "税金を引く前の残り",
  "social-insurance.visual.share": "額面に対する割合",
  "social-insurance.visual.summary":
    "額面 {pay} から、社会保険料として {total} が引かれます。そのうち厚生年金は {pension} です。",
  "social-insurance.visual.note":
    "令和8年度の料率（2026年12月20日時点の公表内容）による概算です。会社の負担分は含みません。",
  "social-insurance.visual.description":
    "健康保険、介護保険、子ども・子育て支援金、厚生年金、雇用保険の保険料を、同じ目盛りの棒で比べます。",
  "social-insurance.visual.alternative":
    "それぞれの保険料、標準額、残りの額は、棒の横に正確な円の額で示します。",
  "social-insurance.error.invalid-field":
    "金額は1円以上、1円単位で入力してください。料率は0～20%、小数点以下5桁までです。",
  "social-insurance.symbol.total": "本人負担の合計",
  "social-insurance.symbol.health-base":
    "健康保険の標準報酬月額または標準賞与額",
  "social-insurance.symbol.pension-base":
    "厚生年金の標準報酬月額または標準賞与額",
  "social-insurance.symbol.pay": "実際の月給または賞与",
  "social-insurance.symbol.health-rate": "健康保険料率（本人負担分）",
  "social-insurance.symbol.care-rate": "介護保険料率（本人負担分、40～64歳）",
  "social-insurance.symbol.employment-rate": "雇用保険料率（本人負担分）",
  "lesson.social-insurance.intro.title": "給与から引かれる社会保険料",
  "lesson.social-insurance.intro.body":
    "会社などで働く人の給与と賞与からは、健康保険、厚生年金、雇用保険の保険料が引かれます。40～64歳の人は介護保険料も加わります。2026年4月分からは、子ども・子育て支援金も加わりました。雇用保険を除く保険料は、会社と本人が半分ずつ負担します。雇用保険は会社の負担のほうが大きくなります。",
  "lesson.social-insurance.method.title":
    "標準報酬月額を決めてから、料率をかける",
  "lesson.social-insurance.method.body":
    "月給を等級に当てはめて標準報酬月額を決め、それぞれの料率をかけます。健康保険は50等級（上限139万円）、厚生年金は32等級（上限65万円）です。賞与は、1,000円未満を切り捨てた標準賞与額に料率をかけます。雇用保険だけは、実際の支給額に料率をかけます。給与から引く額の端数は、50銭以下を切り捨て、50銭を超えると切り上げます。",
  "lesson.social-insurance.formula":
    "T = H × (h + c) + H × 0.115% + P × 9.15% + W × e",
  "lesson.social-insurance.mistakes.title": "よくある間違い",
  "lesson.social-insurance.mistakes.body":
    "通勤手当は、所得税では多くが非課税ですが、社会保険料の計算では月給に含めます。都道府県は住んでいる場所ではなく、勤務先が加入している協会けんぽの支部で選びます。公表されている健康保険料率は会社と本人の合計のことが多いので、本人負担分だけの率を確かめて入れます。",
  "lesson.social-insurance.limits.title": "前提と適用範囲",
  "lesson.social-insurance.limits.body":
    "1つの勤務先で働く70歳未満の人のための概算です。標準報酬月額は入力した月給から求めます。実際には、原則として4～6月の給与の平均で決まり、9月から1年間使われます。賞与は、同じ月や同じ年度にほかの賞与がなく、支給が年3回以下の場合の額です。雇用保険に入らない役員、2026年10月からの短時間労働者の負担軽減、育児休業などの免除、健康保険組合の独自の扱いは含みません。正確な額は、勤務先か加入している健康保険に確かめてください。",
  "lesson.social-insurance.faq.q":
    "協会けんぽと健康保険組合のどちらか、どこでわかりますか？",
  "lesson.social-insurance.faq.a":
    "資格確認書やマイナポータルの「保険者名」で確かめられます。「全国健康保険協会」とあれば協会けんぽです。それ以外は、加入先のホームページなどで本人負担の料率を調べ、「健康保険組合など・月給」に入力してください。",
  "lesson.social-insurance.sources.title": "計算方法と参考資料",
  "lesson.social-insurance.sources.body":
    "健康保険と介護保険の料率（2026年3月分から）は協会けんぽ：https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/rate_prefectures/r08/index.html 。等級と保険料額表：https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf 。厚生年金は日本年金機構：https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20150515-01.html 。賞与：https://www.nenkin.go.jp/service/kounen/hokenryo/hoshu/20141203.html 。子ども・子育て支援金はこども家庭庁：https://www.cfa.go.jp/policies/kodomokosodateshienkinseido 。雇用保険（2026年4月～2027年3月）は厚生労働省：https://www.mhlw.go.jp/content/001692566.pdf 。いずれも2026年12月20日に確認しました。",
  "lesson.social-insurance.example.1": "東京都・39歳以下・月給30万円",
  "lesson.social-insurance.example.2":
    "大阪府・40～64歳・建設の事業・月給41万円",
  "lesson.social-insurance.example.3": "賞与50万500円（1,000円未満を切り捨て）",
  "lesson.social-insurance.example.4": "健康保険組合（本人負担4.5%、介護0.8%）",
} satisfies Record<keyof typeof en, string>;
