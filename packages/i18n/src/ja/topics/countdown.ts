import type { messages as en } from "../../topics/countdown";

export const messages = {
  "countdown.operation.days-until": "残り日数",
  "countdown.field.reference": "起算日",
  "countdown.field.target": "予定日",
  "countdown.answer.one": "あと{days}日",
  "countdown.answer.other": "あと{days}日",
  "countdown.answer.past-one": "{days}日前",
  "countdown.answer.past": "{days}日前",
  "countdown.answer.today": "当日",
  "countdown.working.days-until":
    "{target}の通算日 − {reference}の通算日 = {answer}日",
  "countdown.error.invalid-field":
    "実在する日付をYYYY-MM-DD形式で入力してください（例：2026-12-25）。",
  "countdown.error.invalid-domain": "対応する暦の範囲外の日付です。",
  "countdown.error.output-overflow": "結果が対応範囲を超えています。",
  "countdown.visual.caption": "予定日までの残り期間",
  "countdown.visual.caption-past": "予定日からの経過期間",
  "countdown.visual.reference": "起算日",
  "countdown.visual.target": "予定日",
  "countdown.visual.weeks.one": "{weeks}週間",
  "countdown.visual.weeks.other": "{weeks}週間",
  "countdown.visual.days.one": "{remainder}日",
  "countdown.visual.days.other": "{remainder}日",
  "countdown.visual.span": "{weeksText}と{daysText}",
  "countdown.visual.summary":
    "{reference}から予定日の{target}までの時間軸です。残りは{span}です。",
  "countdown.visual.summary-past":
    "予定日の{target}から{reference}までの時間軸です。{span}が経過しています。",
  "countdown.visual.description":
    "起算日から予定日までの時間軸に月の区切りを示し、間隔を週と日でも表します。",
  "countdown.visual.alternative":
    "同じ2つの日付と、日数および週数で表した間隔を文章でも示しています。",
  "lesson.countdown.intro.title": "この計算でわかること",
  "lesson.countdown.intro.body":
    "予定日までに残っている暦日数を数えます。正の値は予定日がこれから来ること、負の値は予定日から何日過ぎたかを表します。",
  "lesson.countdown.meaning.title": "使い方",
  "lesson.countdown.meaning.body":
    "起算日（通常は今日）と予定日をYYYY-MM-DD形式で入力します。両方の日付を明示するため、いつ計算しても同じ結果になります。表示が自動で減ることはなく、端末の時計も参照しません。",
  "lesson.countdown.formula.days-until": "D = T − N",
  "lesson.countdown.variable.item0":
    "予定日までの日数（過ぎている場合は負の値）",
  "lesson.countdown.variable.item1":
    "起算日の通算日（0001-01-01から数えた日数）",
  "lesson.countdown.variable.item2":
    "予定日の通算日（0001-01-01から数えた日数）",
  "lesson.countdown.example.0": "新年までの日数",
  "lesson.countdown.example.1": "予定日が当日の場合",
  "lesson.countdown.example.2": "予定日を過ぎている場合",
  "lesson.countdown.mistakes.title": "よくある間違い",
  "lesson.countdown.mistakes.body":
    "暦の1日は、地域によっては24時間ちょうどとは限りません。予定日当日を1日余分に数えることはしません。過ぎた日付は0にはならず、負の値になります。",
  "lesson.countdown.limits.title": "前提と制限",
  "lesson.countdown.limits.body":
    "0001年から9999年までのグレゴリオ暦の日付に対応します。時刻、時計、アラーム、タイムゾーン、祝日、通知は扱いません。日付間の日数計算と同じ通算日を使います。",
  "lesson.countdown.sources.title": "出典",
  "lesson.countdown.sources.body":
    "グレゴリオ暦の計算に基づきます。12月20日から1月1日までは、日付の区切りを12回またぎます。",
  "lesson.countdown.faq.q": "過ぎた日付でも計算できますか？",
  "lesson.countdown.faq.a":
    "はい。答えは「○日前」と表示され、計算手順の数値は負の値になります。",
} satisfies Record<keyof typeof en, string>;
