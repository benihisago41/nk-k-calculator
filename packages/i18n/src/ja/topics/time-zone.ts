import { messages as en } from "../../topics/time-zone";

export const messages = {
  // UTCオフセットの表記（UTC+09:00など）は日本語でも同じため、原文を引き継ぐ。
  ...en,
  "time-zone.operation.fixed-offset": "時刻を変換",
  "time-zone.field.hour": "時",
  "time-zone.field.minute": "分",
  "time-zone.field.sourceOffset": "変換元のUTCオフセット",
  "time-zone.field.targetOffset": "変換先のUTCオフセット",
  "time-zone.offset.utc-plus-9": "UTC+09:00（日本標準時）",
  "time-zone.answer.same": "{clock}",
  "time-zone.answer.plus-1": "翌日 {clock}",
  "time-zone.answer.plus-2": "2日後 {clock}",
  "time-zone.answer.minus-1": "前日 {clock}",
  "time-zone.answer.minus-2": "2日前 {clock}",
  "time-zone.day.same": "同日",
  "time-zone.day.plus-1": "翌日",
  "time-zone.day.plus-2": "2日後",
  "time-zone.day.minus-1": "前日",
  "time-zone.day.minus-2": "2日前",
  "time-zone.working.fixed-offset":
    "60 × {hour} + {minute} −（{sourceOffset}）+（{targetOffset}）= {total}分。{total} − 1440 × {dayShift} = 午前0時から{answer}分。時刻は{clock}、日付のずれは{dayShift}日です。",
  "time-zone.error.invalid-field":
    "時は0～23、分は0～59の整数で入力し、両方のUTCオフセットを選んでください。",
  "time-zone.error.invalid-domain": "時は0～23、分は0～59で入力してください。",
  "time-zone.error.output-overflow": "結果が対応範囲を超えています。",
  "time-zone.visual.caption": "同じ瞬間を示す2つの時計",
  "time-zone.visual.zone-day": "{to}・{day}",
  "time-zone.visual.summary":
    "24時間の目盛りを2本並べています。{source}の{from}は、{target}の{to}（{day}）に当たります。",
  "time-zone.visual.description":
    "2つの時計を24時間の目盛りで並べ、オフセットの差だけずらして、変換した瞬間を両方に示します。",
  "time-zone.visual.alternative":
    "変換元と変換先それぞれの時刻とオフセット、日付のずれを文章でも示しています。",
  "lesson.time-zone.intro.title": "この計算でわかること",
  "lesson.time-zone.intro.body":
    "UTCオフセットは、現地の時計が協定世界時（UTC）よりどれだけ進んでいるか、または遅れているかを表します。変換元のオフセットを引くとUTCになり、変換先のオフセットを足すと変換先の現地時刻になります。",
  "lesson.time-zone.meaning.title": "使い方",
  "lesson.time-zone.meaning.body":
    "現地の時と分を入力し、その日付での各地のオフセットを選びます。日本は年間を通じてUTC+09:00、ニューヨークは冬がUTC−05:00、夏がUTC−04:00です。答えは変換先の現地時刻で、日付が変わる場合はそのずれも表示します。",
  "lesson.time-zone.formula.fixed-offset":
    "t = 60h + m − o₁ + o₂; R = t − 1440 × ⌊t ÷ 1440⌋",
  "lesson.time-zone.variable.item0": "変換先の時刻（午前0時からの分数）",
  "lesson.time-zone.variable.item1": "変換元の時",
  "lesson.time-zone.variable.item2": "変換元の分",
  "lesson.time-zone.variable.item3": "変換元のUTCオフセット（分）",
  "lesson.time-zone.variable.item4": "変換先のUTCオフセット（分）",
  "lesson.time-zone.variable.item5": "合計分数。⌊t ÷ 1440⌋が日付のずれ",
  "lesson.time-zone.example.0": "翌日の01:30になる例",
  "lesson.time-zone.example.1": "前日の23:00になる例",
  "lesson.time-zone.example.2": "UTC+05:30で17:30になる例",
  "lesson.time-zone.mistakes.title": "よくある間違い",
  "lesson.time-zone.mistakes.body":
    "都市のオフセットは、夏時間や制度の変更で変わることがあります。オフセットをタイムゾーン名と同じものとみなしたり、1年中同じだと考えたりしないでください。UTCより西の地域では負の符号を付けたまま選びます。",
  "lesson.time-zone.limits.title": "前提と制限",
  "lesson.time-zone.limits.body":
    "UTC−12:00からUTC+14:00まで、30分・45分単位を含むオフセットと、24時間制の時刻に対応します。日付のずれは−2日から+2日までです。タイムゾーンのデータベースや夏時間の自動判定はないため、その日付でのオフセットを先に確認してください。",
  "lesson.time-zone.sources.title": "出典",
  "lesson.time-zone.sources.body":
    "UTCオフセットの加減算に基づきます（1日は1440分）。日本標準時はUTC+9時間です（情報通信研究機構：https://www.nict.go.jp/sts/jst.html ）。翌日になる例、前日に戻る例、30分単位のオフセットの例で検算しています。",
  "lesson.time-zone.faq.q": "夏時間に対応していますか？",
  "lesson.time-zone.faq.a":
    "自動では対応しません。選んだオフセットどうしを変換します。夏時間の期間中は、夏のオフセットを選んでください。",
} satisfies Record<keyof typeof en, string>;
