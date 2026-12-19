import type { messages as en } from "../../topics/date-difference";

export const messages = {
  "date-difference.operation.elapsed-days": "経過日数",
  "date-difference.operation.inclusive-days": "両端を含む日数",
  "date-difference.field.start": "開始日",
  "date-difference.field.end": "終了日",
  "date-difference.answer.one": "{days}日",
  "date-difference.answer.other": "{days}日",
  "date-difference.working.elapsed-days":
    "{end}の通算日 − {start}の通算日 = {answer}日",
  "date-difference.working.inclusive-days":
    "{end}の通算日 − {start}の通算日 + 1 = {answer}日（両端の日を含む）",
  "date-difference.error.invalid-field":
    "実在する日付をYYYY-MM-DD形式で入力してください（例：2026-01-01）。",
  "date-difference.error.invalid-domain":
    "両端を含めて数える場合、終了日は開始日以降にしてください。",
  "date-difference.error.output-overflow": "結果が対応範囲を超えています。",
  "date-difference.visual.elapsed-days.caption": "2つの日付の間隔",
  "date-difference.visual.inclusive-days.caption":
    "両端の日を含めた2つの日付の期間",
  "date-difference.visual.elapsed-days.span": "{days}日",
  "date-difference.visual.inclusive-days.span": "{days}日（両端を含む）",
  "date-difference.visual.reversed": "{days}日（終了日が開始日より前）",
  "date-difference.visual.start": "開始",
  "date-difference.visual.end": "終了",
  "date-difference.visual.elapsed-days.summary":
    "{start}から{end}までの時間軸に月または年の区切りを示しています。間隔は{days}日です。",
  "date-difference.visual.inclusive-days.summary":
    "{start}から{end}までの時間軸に月または年の区切りを示しています。両端の日を含めると{days}日です。",
  "date-difference.visual.description":
    "2つの日付を結ぶ時間軸に、またいだ月または年の区切りと日数を示します。",
  "date-difference.visual.alternative":
    "同じ2つの日付と日数を文章でも示しています。",
  "lesson.date-difference.intro.title": "この計算でわかること",
  "lesson.date-difference.intro.body":
    "経過日数は、ある日付から別の日付までの間隔です。両端を含む日数は、開始日から終了日までの日付をすべて数えるため、経過日数より必ず1日多くなります。",
  "lesson.date-difference.meaning.title": "使い方",
  "lesson.date-difference.meaning.body":
    "2つの日付をYYYY-MM-DD形式で入力します。予告期間のような長さを知りたいときは経過日数を選びます。日付を入れ替えると負の値になります。旅行日数や出席日のように、すべての日を数えたいときは両端を含む日数を選びます。この場合、終了日は開始日以降でなければなりません。",
  "lesson.date-difference.formula.elapsed-days": "D = E − S",
  "lesson.date-difference.formula.inclusive-days": "D = E − S + 1",
  "lesson.date-difference.variable.item0": "日数",
  "lesson.date-difference.variable.item1":
    "開始日の通算日（0001-01-01から数えた日数）",
  "lesson.date-difference.variable.item2":
    "終了日の通算日（0001-01-01から数えた日数）",
  "lesson.date-difference.example.0": "うるう日をまたぐ場合",
  "lesson.date-difference.example.1": "日付を逆にした場合",
  "lesson.date-difference.example.2": "3日分の日付をすべて数える場合",
  "lesson.date-difference.mistakes.title": "よくある間違い",
  "lesson.date-difference.mistakes.body":
    "同じ日どうしの経過日数は0日ですが、両端を含めると1日です。夏時間のある地域では、暦の1日が24時間ちょうどとは限りません。日付は読み違いのない年-月-日の形式で入力してください。",
  "lesson.date-difference.limits.title": "前提と制限",
  "lesson.date-difference.limits.body":
    "0001年から9999年までのグレゴリオ暦に対応します。時刻、タイムゾーン、祝日、営業日は考慮しません。両端を含む計算では、終了日が開始日より前の入力は受け付けません。",
  "lesson.date-difference.sources.title": "出典",
  "lesson.date-difference.sources.body":
    "グレゴリオ暦のうるう年の規則に基づきます。検算：2月28日から3月1日までは、2024年は2日、2023年は1日です。",
  "lesson.date-difference.faq.q": "うるう年は考慮されますか？",
  "lesson.date-difference.faq.a":
    "はい。4で割り切れる年はうるう年です。ただし、100で割り切れる年は、400でも割り切れる場合に限りうるう年になります。",
} satisfies Record<keyof typeof en, string>;
