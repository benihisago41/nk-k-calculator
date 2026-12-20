import type { messages as en } from "../../topics/business-days";

export const messages = {
  "business-days.operation.count-business-days": "営業日数を数える",
  "business-days.operation.add-business-days": "○営業日後の日付",
  "business-days.field.start": "開始日",
  "business-days.field.end": "終了日",
  "business-days.field.days": "営業日数",
  "business-days.field.yearEnd": "年末年始（12月29日～1月3日）",
  "business-days.yearEnd.closed": "休みにする",
  "business-days.yearEnd.open": "休みにしない",
  "business-days.field.total": "暦日数",
  "business-days.field.business": "営業日",
  "business-days.field.weekends": "土曜・日曜",
  "business-days.field.holidays": "平日の祝日・休日",
  "business-days.field.closures": "年末年始の休み",
  "business-days.result": "結果",
  "business-days.answer.one": "{days}営業日",
  "business-days.answer.other": "{days}営業日",
  "business-days.answer.date": "{date}（{weekday}）",
  "business-days.working.count-business-days":
    "暦日 {total} 日 − 土日 {weekends} 日 − 平日の祝日 {holidays} 日 − 年末年始 {closures} 日 = {business} 営業日",
  "business-days.working.add-business-days":
    "{start} の翌日から数えて、暦日 {total} 日 − 土日 {weekends} 日 − 平日の祝日 {holidays} 日 − 年末年始 {closures} 日 = {business} 営業日。到達日は {date}",
  "business-days.error.invalid-field":
    "日付は 2026-10-11 のように実在する日付を、営業日数は1～500の整数で入力してください。",
  "business-days.error.invalid-domain":
    "祝日がわかる2024年1月1日～2027年12月31日の範囲で、終了日は開始日以降にしてください。",
  "business-days.error.output-overflow": "結果が対応する範囲を超えています。",
  "business-days.visual.caption": "期間の内訳",
  "business-days.visual.total": "暦日数",
  "business-days.visual.days": "{days}日",
  "business-days.visual.summary":
    "暦日 {total} 日の内訳は、営業日 {business} 日、土日 {weekends} 日、平日の祝日 {holidays} 日、年末年始の休み {closures} 日です。",
  "business-days.visual.description":
    "暦日数を、営業日、土曜・日曜、平日の祝日・休日、年末年始の休みに分けて1本の棒で示します。",
  "business-days.visual.alternative":
    "それぞれの日数は、棒の横に数値で示します。",
  "lesson.business-days.intro.title": "営業日の数え方",
  "lesson.business-days.intro.body":
    "ここでの営業日は、土曜・日曜と、国民の祝日に関する法律で定める祝日・休日を除いた日です。官公庁が休みになる12月29日から1月3日までを、休みに含めるかどうかも選べます。",
  "lesson.business-days.method.title": "日数を数えるか、日付を求める",
  "lesson.business-days.method.body":
    "「営業日数を数える」では、開始日と終了日の両方を含めて数えます。「○営業日後の日付」では、開始日の翌日を1日目として数えます。金曜日の1営業日後は、ふつう次の月曜日です。",
  "lesson.business-days.formula": "B = D − W − H − Y",
  "lesson.business-days.example.1": "2026年9月の営業日数",
  "lesson.business-days.example.2": "5月の連休をまたぐ5営業日後",
  "lesson.business-days.example.3": "年末年始をまたぐ3営業日後",
  "lesson.business-days.mistakes.title": "よくある間違い",
  "lesson.business-days.mistakes.body":
    "祝日が日曜日に当たると、その後の最も近い祝日でない日が休日になります。土曜日に当たった祝日は、振り替えられません。契約や規則で初日を数えるかどうかによって結果が1日変わるので、先に確認してください。",
  "lesson.business-days.limits.title": "前提と適用範囲",
  "lesson.business-days.limits.body":
    "対象は、内閣府が祝日を公表している2024年1月1日から2027年12月31日までです。会社独自の休日、夏季休業、銀行の取り扱い、土曜営業は含みません。期限の判断に使うときは、提出先や取引先の休業日も確認してください。",
  "lesson.business-days.faq.q": "2028年の日付を使えないのはなぜですか？",
  "lesson.business-days.faq.a":
    "春分の日と秋分の日は、前の年の2月に官報で公表されて決まります。2028年の祝日は、まだ正式に決まっていません。",
  "lesson.business-days.sources.title": "参考資料",
  "lesson.business-days.sources.body":
    "祝日は内閣府「国民の祝日について」：https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html 。年末年始の休みは「行政機関の休日に関する法律」（昭和63年法律第91号）第1条：https://laws.e-gov.go.jp/law/363AC0000000091 。いずれも2026年12月20日に確認しました。上の例は、数え方を確かめるための独立した検証例です。",
} satisfies Record<keyof typeof en, string>;
