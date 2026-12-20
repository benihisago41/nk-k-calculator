import type { messages as en } from "../../topics/meeting-cost";

export const messages = {
  "unit.usd": "円",
  "finance.money": "¥{amount}",
  "finance.money.negative": "−¥{amount}",
  "finance.percent": "{value}%",
  "meeting-cost.operation.meeting-cost": "会議の費用",
  "meeting-cost.operation.budget-minutes": "予算内で使える時間",
  "meeting-cost.field.attendees": "会議の参加者",
  "meeting-cost.field.minutes": "会議時間",
  "meeting-cost.field.frequency": "開催頻度",
  "meeting-cost.field.refocus": "1人あたりの作業再開にかかる時間",
  "meeting-cost.field.overhead": "給与以外も含めた人件費の倍率",
  "meeting-cost.field.hours": "年間の労働時間",
  "meeting-cost.field.budget": "会議の予算",
  "meeting-cost.field.people": "人数",
  "meeting-cost.field.salary": "1人あたりの年収",
  "meeting-cost.unit.minutes": "分数（分）",
  "meeting-cost.unit.hours": "時間数（時間）",
  "meeting-cost.frequency.once": "1回だけ",
  "meeting-cost.frequency.daily": "営業日は毎日",
  "meeting-cost.frequency.twice-weekly": "週2回",
  "meeting-cost.frequency.weekly": "毎週",
  "meeting-cost.frequency.biweekly": "隔週",
  "meeting-cost.frequency.monthly": "毎月",
  "meeting-cost.frequency.quarterly": "3か月ごと",
  "meeting-cost.answer.meeting-cost": "会議1回の費用",
  "meeting-cost.answer.budget-minutes": "予算内で使える時間",
  "meeting-cost.answer.value.meeting-cost": "{amount}",
  "meeting-cost.answer.value.budget-minutes": "{minutes}分",
  "meeting-cost.answer.room":
    "{people}人で、1時間あたり {roomHour}、1分あたり {roomMinute} です。",
  "meeting-cost.answer.year": "年間 {yearly}（{count}回）",
  "meeting-cost.answer.spent":
    "{minutes}分の会議にかかる費用は、予算 {budget} のうち {spent} です。",
  "meeting-cost.answer.under-minute":
    "1分未満です。この会議には1分あたり {roomMinute} かかります。",
  "meeting-cost.working.room":
    "{people}人の年収の合計 ¥{salaryTotal} × 人件費の倍率 {overhead} ÷ 年間 {hours} 時間 = 参加者全員で1時間あたり ¥{roomHour}（次の計算では丸める前の値を使います）。",
  "meeting-cost.working.meeting":
    "1時間あたり ¥{roomHour} × {minutes}分 ÷ 60 = 1回あたり ¥{answer}（1円単位に丸め）。",
  "meeting-cost.working.meeting-refocus":
    "1時間あたり ¥{roomHour} ×（会議 {minutes}分 + 作業再開 {refocus}分）÷ 60 = 1回あたり ¥{answer}（1円単位に丸め）。",
  "meeting-cost.working.year":
    "{frequency}の開催は年{count}回です：¥{answer} × {count} = 年間 ¥{yearly}。",
  "meeting-cost.working.budget":
    "¥{budget} ÷ 1時間あたり ¥{roomHour} × 60 ≈ {exact}分。予算を超えないよう切り捨てて {answer}分です。",
  "meeting-cost.ui.add-group": "グループを追加",
  "meeting-cost.ui.remove-group": "グループ{index}を削除",
  "meeting-cost.ui.group": "グループ{index}",
  "meeting-cost.ui.times": "×",
  "meeting-cost.ui.custom": "その他",
  "meeting-cost.ui.fewer": "グループ{index}を1人減らす",
  "meeting-cost.ui.more": "グループ{index}を1人増やす",
  "meeting-cost.ui.assumptions": "費用の前提",
  "meeting-cost.ui.assumptions-summary":
    "人件費の倍率 {overhead}、年間 {hours} 時間",
  "meeting-cost.ui.overhead-option": "×{value}",
  "meeting-cost.ui.overhead-none": "給与のみ",
  "meeting-cost.ui.hours-option": "{hours}（週{week}時間）",
  "meeting-cost.unit.min": "分",
  "meeting-cost.unit.h": "時間",
  "meeting-cost.ui.preset": "{minutes}分",
  "meeting-cost.ui.refocus-none": "含めない",
  "meeting-cost.ui.overhead-note":
    "会社は給与のほかに、社会保険料の会社負担分、福利厚生、機器、事務所などの費用も負担します。倍率は会社によって違うため、自社の数値がわかればそれを使ってください。初期値の1.3は仮の値です。",
  "meeting-cost.ticker.heading": "会議中の費用カウンター",
  "meeting-cost.ticker.intro":
    "会議の開始と同時に動かして、画面を共有してください。1分あたり {roomMinute} で増えます。",
  "meeting-cost.ticker.start": "開始",
  "meeting-cost.ticker.pause": "一時停止",
  "meeting-cost.ticker.resume": "再開",
  "meeting-cost.ticker.reset": "リセット",
  "meeting-cost.ticker.elapsed": "経過時間",
  "meeting-cost.ticker.spent": "これまでの費用",
  "meeting-cost.ticker.planned": "予定 {answer} の {percent}",
  "meeting-cost.ticker.over": "予定 {answer} を {over} 超過",
  "meeting-cost.ticker.fullscreen": "全画面表示",
  "meeting-cost.visual.caption": "費用の内訳",
  "meeting-cost.visual.meeting": "会議中の時間",
  "meeting-cost.visual.refocus": "作業に戻るまでの時間",
  "meeting-cost.visual.group": "{people}人 × {salary}",
  "meeting-cost.visual.per-meeting": "1回あたり",
  "meeting-cost.visual.monthly": "1か月あたり",
  "meeting-cost.visual.yearly": "1年あたり",
  "meeting-cost.visual.person-hours": "年間の延べ時間（人時）",
  "meeting-cost.visual.fte": "1人の年間労働時間に対する割合",
  "meeting-cost.visual.savings": "見直しで年間に減らせる費用",
  "meeting-cost.visual.minute-saving": "1分短くする",
  "meeting-cost.visual.person-saving": "参加者を1人減らす（平均年収）",
  "meeting-cost.visual.five-saving": "5分短くする",
  "meeting-cost.visual.halve-saving": "回数を半分にする",
  "meeting-cost.visual.summary":
    "会議1回の費用は {answer} です。内訳は会議中の時間が {meetingPart}、作業に戻るまでの時間が {refocusPart} です。年間では {yearly}、延べ {personHours} 人時になります。",
  "meeting-cost.visual.budget-caption": "1分ごとにかかる費用",
  "meeting-cost.visual.per-minute": "1分あたり",
  "meeting-cost.visual.per-hour": "1時間あたり",
  "meeting-cost.visual.budget": "予算",
  "meeting-cost.visual.budget-summary":
    "この会議には1分あたり {roomMinute} かかるため、予算 {budget} で {minutes}分使えます。その費用は {spent} です。",
  "meeting-cost.visual.description":
    "1回の会議の費用を、参加者のグループごと、会議中と作業再開の時間ごとに棒で分けて示します。続けて、月間・年間の費用と、短縮や人数の見直しで減らせる額を表示します。",
  "meeting-cost.visual.alternative":
    "グループごとの費用と年間の数値は、すべて正確な円の額で表示します。",
  "meeting-cost.error.invalid-field":
    "人数は整数、年収は1円単位で入力してください。",
  "meeting-cost.error.out-of-range":
    "グループは12まで、1グループ10,000人まで、会議は1～1,440分、作業再開は240分まで、倍率は1～5、年間労働時間は1～8,784時間、予算は0より大きい値で入力してください。",
  "meeting-cost.error.no-attendees": "参加者を1人以上入力してください。",
  "meeting-cost.error.zero-cost":
    "全員の年収が0円なので、会議の費用も0円です。",
  "meeting-cost.error.output-overflow":
    "結果が対応する金額の範囲を超えています。",
  "lesson.meeting-cost.intro.title": "会議に本当にかかる費用",
  "lesson.meeting-cost.intro.body":
    "会議では、参加者全員の時間を同時に使います。8人で1時間の会議をすれば、合計で1日分の勤務時間にあたります。金額で見えるようにすると、続ける会議、短くできる会議、本当に必要な参加者を判断しやすくなります。",
  "lesson.meeting-cost.method.title": "知りたいことを選んで入力する",
  "lesson.meeting-cost.method.body":
    "今ある会議や予定している会議の費用を知りたいときは「会議の費用」を選びます。年収の水準ごとに1グループを作ります。平均年収で8人を1グループにしても、管理職と担当者に分けてもかまいません。決めごとに使える予算から会議時間を知りたいときは「予算内で使える時間」を選びます。",
  "lesson.meeting-cost.formula":
    "R = (Σ n × S) × k ÷ H、1回の費用 C = R × (m + f) ÷ 60、年間の費用 = C × N、予算内の時間（分） = B ÷ R × 60",
  "lesson.meeting-cost.var.room": "参加者全員の1時間あたりの費用",
  "lesson.meeting-cost.var.count": "年間の会議の回数",
  "lesson.meeting-cost.mistakes.title": "よくある間違い",
  "lesson.meeting-cost.mistakes.body":
    "給与だけで計算すると費用を少なく見積もります。会社は社会保険料や福利厚生、機器の費用も負担しており、その分を人件費の倍率で加えます。また、毎週の会議を年52回と数えると、祝日や休暇で中止になる分だけ多くなります。この計算機は年48週、240営業日で数えます。費用だけで会議の価値は決まりません。1週間分の無駄な作業を防げる会議なら、十分に元が取れます。",
  "lesson.meeting-cost.limits.title": "前提と適用範囲",
  "lesson.meeting-cost.limits.body":
    "年収は1円単位、年間労働時間は全員同じ、年48週または240営業日と仮定します。1回の費用は一度だけ四捨五入して1円単位にし、年間の費用はその額に回数を掛けます。準備、移動、会議後の作業、会議が生む価値は含みません。学習用の概算で、会計・給与・税務の助言ではありません。",
  "lesson.meeting-cost.faq.q": "人件費の倍率はいくつにすればよいですか？",
  "lesson.meeting-cost.faq.a":
    "会社負担分を含む1時間あたりの人件費がわかる場合は、その額に年間労働時間を掛けた金額を年収の欄に入れ、倍率を1にします。わからない場合は、給与だけを数える1と、仮の倍率を入れた場合の両方を試し、幅を持って見てください。",
  "lesson.meeting-cost.faq2.q": "作業再開の時間を数えるのはなぜですか？",
  "lesson.meeting-cost.faq2.a":
    "集中が必要な仕事は、中断すると元に戻るまで時間がかかります。午後の途中に会議が入ると、その後の時間の一部も失われます。この項目は任意で、1人あたりの時間を入力します。会議の時間だけを数えるなら0のままにしてください。",
  "lesson.meeting-cost.sources.title": "計算方法と参考資料",
  "lesson.meeting-cost.sources.body":
    "1人の1時間あたりの費用に使った時間を掛け、参加者全員分を合計します。企業が負担する労働費用の調査は、厚生労働省の「就労条件総合調査」で公表されています：https://www.mhlw.go.jp/toukei/list/11-23.html 。この計算機はその数値を使っていません。上の例は、計算方法を確かめるための独立した検証例です。",
  "lesson.meeting-cost.example.1": "毎週のチーム定例",
  "lesson.meeting-cost.example.2": "作業再開の時間も含めた毎日の朝会",
  "lesson.meeting-cost.example.3": "1回だけの短い打ち合わせ",
  "lesson.meeting-cost.example.4": "予算50,000円の決めごとに使える時間",
} satisfies Record<keyof typeof en, string>;
