import type { messages as en } from "../../topics/work-hours";

export const messages = {
  "work-hours.operation.paid-hours": "実労働時間",
  "work-hours.field.start": "始業時刻",
  "work-hours.field.end": "終業時刻",
  "work-hours.field.overnight": "終業日",
  "work-hours.choice.same-day": "当日",
  "work-hours.choice.next-day": "翌日",
  "work-hours.field.break": "無給の休憩",
  "work-hours.unit.min": "分",
  "work-hours.answer.one": "{hours}時間",
  "work-hours.answer.other": "{hours}時間",
  "work-hours.working.paid-hours":
    "{start}から{end}までは{elapsed}分。{elapsed}分 − 休憩{break}分 = {paid}分。{paid} ÷ 60 = {answer}時間",
  "work-hours.error.invalid-field":
    "時刻は24時間制のHH:MM形式（例：09:00、17:30）、休憩は分単位の整数で入力してください。",
  "work-hours.error.invalid-domain":
    "終業時刻は始業時刻より後にしてください（夜勤は「翌日」を選択）。勤務は24時間以内、休憩は勤務時間以下にしてください。",
  "work-hours.error.output-overflow": "結果が対応範囲を超えています。",
  "work-hours.visual.caption": "勤務時間に占める労働時間と休憩",
  "work-hours.visual.total": "勤務 {start}～{end}",
  "work-hours.visual.paid": "労働時間",
  "work-hours.visual.break": "無給の休憩",
  "work-hours.visual.hours": "{hours}時間",
  "work-hours.visual.minutes": "{minutes}分",
  "work-hours.visual.hours-minutes": "{hours}時間{minutes}分",
  "work-hours.visual.summary":
    "{start}から{end}までの勤務（{shift}）を、労働時間{paid}と無給の休憩{break}に分けた棒です。",
  "work-hours.visual.description":
    "勤務全体を1本の棒で表し、労働時間と無給の休憩に分けて示します。",
  "work-hours.visual.alternative":
    "勤務の時刻、長さ、労働時間、休憩を文章でも示しています。",
  "lesson.work-hours.intro.title": "この計算でわかること",
  "lesson.work-hours.intro.body":
    "始業から終業までの時間から無給の休憩を引き、10進数の時間で表します。7時間30分は7.5時間です。勤務表や給与計算では、この形式がよく使われます。",
  "lesson.work-hours.meaning.title": "使い方",
  "lesson.work-hours.meaning.body":
    "始業と終業の時刻を24時間制のHH:MM形式で、無給の休憩を分単位の整数で入力します。午前0時を過ぎて終わる勤務では、終業日を「翌日」にします。終業が始業より早い時刻のとき、夜勤なのか入力ミスなのかを推測しないために選ぶ方式にしています。",
  "lesson.work-hours.formula.paid-hours": "H = (e − s + 1440n − b) ÷ 60",
  "lesson.work-hours.variable.item0": "実労働時間",
  "lesson.work-hours.variable.item1": "始業時刻（午前0時からの分数）",
  "lesson.work-hours.variable.item2": "終業時刻（午前0時からの分数）",
  "lesson.work-hours.variable.item3": "終業が翌日なら1、当日なら0",
  "lesson.work-hours.variable.item4": "無給の休憩（分）",
  "lesson.work-hours.example.0": "09:00～17:00、休憩30分",
  "lesson.work-hours.example.1": "日をまたぐ夜勤",
  "lesson.work-hours.example.2": "短時間の勤務",
  "lesson.work-hours.mistakes.title": "よくある間違い",
  "lesson.work-hours.mistakes.body":
    "30分は0.5時間であり、0.30時間ではありません。休憩を二重に引いたり、夜勤で「翌日」を選び忘れたりしないでください。休憩が有給かどうかは勤務先の規定によります。無給の分だけを入力してください。",
  "lesson.work-hours.limits.title": "前提と制限",
  "lesson.work-hours.limits.body":
    "24時間以内の勤務を時計の時刻どおりに計算します。夏時間の補正、残業、深夜・休日の割増、賃金、法定の休憩時間の判定は含みません。始業と終業が同じ時刻で「翌日」を選ぶと24時間の勤務になります。休憩は勤務時間を超えられません。",
  "lesson.work-hours.sources.title": "出典",
  "lesson.work-hours.sources.body":
    "1時間 = 60分の正確な換算に基づきます。勤務時間の例は別途作成して検算しています。",
  "lesson.work-hours.faq.q": "なぜ終業が翌日かどうかを選ぶのですか？",
  "lesson.work-hours.faq.a":
    "終業が始業より早い時刻の場合、夜勤と入力ミスの両方が考えられます。「翌日」を選ぶことで、どちらの意味かを明確にします。",
} satisfies Record<keyof typeof en, string>;
