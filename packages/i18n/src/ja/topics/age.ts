import type { messages as en } from "../../topics/age";

export const messages = {
  "age.operation.completed-years": "満年齢",
  "age.field.birth": "生年月日",
  "age.field.asof": "基準日",
  "age.answer.one": "{years}歳",
  "age.answer.other": "{years}歳",
  "age.working.completed-years":
    "{birth}から{asof}までは{days}日で、その間に誕生日を{answer}回迎えているため、満{answer}歳です。",
  "age.error.invalid-field":
    "実在する日付をYYYY-MM-DD形式で入力してください（例：1990-06-15）。",
  "age.error.invalid-domain": "生年月日は基準日以前の日付にしてください。",
  "age.error.output-overflow": "結果が対応範囲を超えています。",
  "age.visual.caption": "生年月日から基準日まで",
  "age.visual.start": "誕生",
  "age.visual.end": "基準日",
  "age.visual.marker": "{years}歳",
  "age.visual.span": "{years}年・{days}日",
  "age.visual.summary":
    "{birth}の誕生から{asof}までの時間軸に、節目の誕生日を示しています。満{years}歳、通算{days}日です。",
  "age.visual.description":
    "生年月日から基準日までの時間軸に節目の誕生日を示し、満年齢と通算日数を表示します。",
  "age.visual.alternative":
    "同じ2つの日付、満年齢、経過日数を文章でも示しています。",
  "lesson.age.intro.title": "この計算でわかること",
  "lesson.age.intro.body":
    "満年齢は、すでに迎えた誕生日の回数です。日数を365で割った値ではなく、暦に基づいて数えます。",
  "lesson.age.meaning.title": "使い方",
  "lesson.age.meaning.body":
    "生年月日と、年齢を知りたい基準日をYYYY-MM-DD形式で入力します。基準日は過去でも未来でもかまいませんが、生年月日より前にはできません。2月29日生まれの場合、平年は3月1日に年齢が1つ上がるものとして数えます。",
  "lesson.age.formula.completed-years": "A = y − b − k",
  "lesson.age.variable.item0": "満年齢",
  "lesson.age.variable.item1": "生まれた年",
  "lesson.age.variable.item2": "基準日の年",
  "lesson.age.variable.item3":
    "y年の誕生日をまだ迎えていなければ1、迎えていれば0",
  "lesson.age.example.0": "2月29日生まれの場合",
  "lesson.age.example.1": "誕生日の前日",
  "lesson.age.example.2": "生まれた当日",
  "lesson.age.mistakes.title": "よくある間違い",
  "lesson.age.mistakes.body":
    "経過日数を365で割ると、うるう年や誕生日の前後で誤差が出ます。基準日が今日とは限らないため、入力した日付を確認してください。2月29日生まれの扱いは計算上の取り決めであり、法律上の年齢の数え方とは異なる場合があります。",
  "lesson.age.limits.title": "前提と制限",
  "lesson.age.limits.body":
    "0001年から9999年までのグレゴリオ暦の日付に対応します。時刻、タイムゾーン、成年などの法律上の規定は扱いません。2月29日生まれは、平年では3月1日に年齢が上がるものとします。日本の法律では誕生日の前日の終了時に年齢が加算されるため、手続きでは所管の窓口の案内を確認してください。",
  "lesson.age.sources.title": "出典",
  "lesson.age.sources.body":
    "グレゴリオ暦のうるう年の規則と暦日の計算に基づきます。2月29日生まれの例と誕生日前日の例で、別途検算しています。",
  "lesson.age.faq.q": "なぜ基準日を入力するのですか？",
  "lesson.age.faq.a":
    "日付を明示すると、いつ計算しても同じ結果になります。端末の時計に頼らず、過去や将来の時点での年齢も求められます。",
} satisfies Record<keyof typeof en, string>;
