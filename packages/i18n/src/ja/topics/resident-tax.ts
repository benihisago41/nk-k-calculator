import type { messages as en } from "../../topics/resident-tax";
import { japanTax } from "../japan-payroll";

export const messages = {
  ...japanTax,
  "resident-tax.operation.resident-tax-year": "1年分の住民税",
  "resident-tax.answer.resident-tax-year": "1年分の住民税（概算）",
  "resident-tax.working.exempt":
    "所得{net}円は非課税の基準{line}円以下なので、住民税はかからない。",
  "resident-tax.working.flat":
    "所得{net}円は所得割の非課税の基準{line}円以下なので、均等割と森林環境税だけがかかる。",
  "resident-tax.working.levy": "所得割 = {taxable}円 × 10% = {levy}円。",
  "resident-tax.working.credit":
    "調整控除を引く：{levy}円 − {credit}円 = {rest}円。",
  "resident-tax.working.relief":
    "税を引いた後の所得が{line}円を下回らないように、さらに{relief}円を引く。",
  "resident-tax.working.split":
    "それぞれ100円未満を切り捨てる：市区町村{city}円、都道府県{prefecture}円。",
  "resident-tax.working.total":
    "合計 = 所得割{income}円 + 均等割{perCapita}円 + 森林環境税{forest}円 = {tax}円。",
  "resident-tax.visual.caption": "住民税の内訳",
  "resident-tax.visual.city": "所得割（市区町村）",
  "resident-tax.visual.prefecture": "所得割（都道府県）",
  "resident-tax.visual.perCapita": "均等割",
  "resident-tax.visual.forest": "森林環境税",
  "resident-tax.visual.net": "給与所得（控除後の金額）",
  "resident-tax.visual.taxable": "課税所得",
  "resident-tax.visual.per-month": "12か月で割った額",
  "resident-tax.visual.share": "年収に対する税額の割合",
  "resident-tax.visual.summary":
    "年収 {pay} に対する1年分の住民税は {total} です。",
  "resident-tax.visual.note":
    "令和8年中の収入に対して令和9年6月から納める分を、標準の税率（2026年12月20日時点の公表内容）で求めた概算です。地域によって少し高くなります。",
  "resident-tax.visual.description":
    "市区町村と都道府県の所得割、均等割、森林環境税を、同じ目盛りの棒で比べます。",
  "resident-tax.visual.alternative":
    "それぞれの額、所得、課税所得は、棒の横と下に正確な円の額で示します。",
  "resident-tax.error.invalid-field":
    "年収は1円以上、そのほかの金額は0円以上を、1円単位で入力してください。人数はそれぞれ0～20人です。",
  "resident-tax.symbol.tax": "住民税（森林環境税を含む）",
  "resident-tax.symbol.income": "給与所得控除を引いた後の所得",
  "resident-tax.symbol.deductions": "所得控除の合計",
  "resident-tax.symbol.credit": "調整控除",
  "lesson.resident-tax.intro.title": "前の年の給与にかかる住民税",
  "lesson.resident-tax.intro.body":
    "住民税は、1月1日に住んでいる市区町村と都道府県に納める税金です。前の年の所得をもとに決まり、会社員は6月から翌年5月までの給与から引かれます。大部分は、課税所得の10%にあたる所得割です。これに、均等割4,000円と森林環境税1,000円の合わせて5,000円が加わります。",
  "lesson.resident-tax.method.title": "10%をかけて、調整控除を引く",
  "lesson.resident-tax.method.body":
    "給与所得の求め方は所得税と同じですが、所得控除は所得税より小さく、基礎控除は43万円、配偶者控除と多くの扶養控除は33万円です。この差による負担を和らげるのが調整控除で、多くの人は2,500円以上になります。税率は市区町村が6%、都道府県が4%で、それぞれ100円未満を切り捨てます。所得が一定の基準以下の人には、所得割や均等割がかかりません。",
  "lesson.resident-tax.formula": "T = (I − D) × 10% − C + 5,000",
  "lesson.resident-tax.mistakes.title": "よくある間違い",
  "lesson.resident-tax.mistakes.body":
    "今年納める額を見積もるときは、前の年の年収を入れます。昇給や退職をしても、その年に納める住民税は前の年の所得で決まります。所得控除の額は、所得税の額をそのまま使えません。生命保険料控除などは、住民税のほうが小さくなります。16歳未満の子どもに扶養控除はありませんが、税金がかからない基準を決めるときは人数に数えます。",
  "lesson.resident-tax.limits.title": "前提と適用範囲",
  "lesson.resident-tax.limits.body":
    "収入が給与だけの人のための、標準の税率による概算です。都道府県が均等割に500円などを上乗せしている地域や、税率が違う地域があります。均等割がかからない基準は東京23区のもので、これより低い市町村もあります。配偶者特別控除、特定親族特別控除、障害者・未成年者・ひとり親などの非課税、70歳以上の家族の加算、ふるさと納税、住宅ローン控除、給与以外の所得は扱いません。正確な額は、税額の決定通知書か、お住まいの市区町村に確かめてください。",
  "lesson.resident-tax.faq.q":
    "就職した年に住民税が引かれないのは、なぜですか？",
  "lesson.resident-tax.faq.a":
    "住民税は前の年の所得で決まるためです。前の年に所得がほとんどなければかからず、多くの場合、2年目の6月から引かれ始めます。",
  "lesson.resident-tax.sources.title": "計算方法と参考資料",
  "lesson.resident-tax.sources.body":
    "税率は総務省：https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html 。非課税の基準は東京都主税局：https://www.tax.metro.tokyo.lg.jp/kazei/life/kojin_ju 。所得控除は東京都北区：https://www.city.kita.lg.jp/living/tax/1001899/1001911/1001915.html 。調整控除は平川市：https://www.city.hirakawa.lg.jp/kurashi/zeikin/kojin/zeiritsukoujyo.html 。給与所得控除は国税庁：https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm 。いずれも2026年12月20日に確認しました。",
  "lesson.resident-tax.example.1": "扶養なし・年収500万円",
  "lesson.resident-tax.example.2": "配偶者と17歳の子・年収500万円",
  "lesson.resident-tax.example.3": "扶養なし・年収119万円（税額0円）",
  "lesson.resident-tax.example.4":
    "配偶者あり・年収186万1,000円（非課税の基準を少し超えた場合）",
} satisfies Record<keyof typeof en, string>;
