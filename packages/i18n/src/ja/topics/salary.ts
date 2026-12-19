import type { messages as en } from "../../topics/salary";

export const messages = {
  "unit.usd": "円",
  "unit.percent": "パーセント（%）",
  "finance.money": "¥{amount}",
  "finance.money.negative": "−¥{amount}",
  "finance.percent": "{value}%",
  "salary.operation.annual-to-hourly": "年収を時給に換算",
  "salary.operation.hourly-to-annual": "時給を年収に換算",
  "salary.field.annual": "年収（額面）",
  "salary.field.hourly": "時給",
  "salary.field.hours": "週あたりの労働時間",
  "salary.field.weeks": "給与が支払われる週数（年間）",
  "salary.unit.hours": "時間数（時間）",
  "salary.unit.weeks": "週数（週）",
  "salary.answer.annual-to-hourly": "時給換算",
  "salary.answer.hourly-to-annual": "年収換算",
  "salary.answer.value.annual-to-hourly": "{amount}/時間",
  "salary.answer.value.hourly-to-annual": "{amount}/年",
  "salary.working.summary":
    "{question}：週{hours}時間 × 年{weeks}週 = 年間の労働時間。年収をこの時間で割ると時給、時給にこの時間を掛けると年収です。¥{pay} → ¥{answer}（1円単位に丸め）。",
  "salary.visual.caption": "同じ給与を期間ごとに表した額",
  "salary.visual.hourly": "時給",
  "salary.visual.weekly": "週あたり",
  "salary.visual.monthly": "月あたり",
  "salary.visual.annual": "年収",
  "salary.visual.summary":
    "額面の給与は、時給 {hourly}、週あたり {weekly}、月あたり {monthly}、年収 {annual} です。",
  "salary.visual.note":
    "税金や社会保険料を引く前の額面です。月あたりは年収の12分の1で、残業代と賞与は含みません。",
  "salary.visual.description":
    "4つの金額は、同じ額面の給与を時給、週、月、年で表したもので、それぞれ一度だけ1円単位に丸めています。",
  "salary.visual.alternative":
    "期間ごとの額面の給与を正確な円の額で示しています。",
  "salary.error.invalid-field":
    "給与は1円単位で、労働時間は桁区切りのない数値で入力してください。",
  "salary.error.out-of-range":
    "週あたりの労働時間は0.01～168時間、年間の週数は1～53週で入力してください。",
  "salary.error.output-overflow": "結果が対応する金額の範囲を超えています。",
  "lesson.salary.intro.title": "年収と時給",
  "lesson.salary.intro.body":
    "年収と時給を互いに換算すると、働く時間に対する給与の水準を比べられます。税金や社会保険料を引く前の額面の比較で、手取り額の計算ではありません。",
  "lesson.salary.method.title": "換算の向きを選び、数値を入力",
  "lesson.salary.method.body":
    "年収から時給を求める場合は年収を、時給から年収を求める場合は時給を入力します。月給制のように休暇中も給与が支払われる場合は、その週も年間の週数に含めます。賞与を含めて比べたいときは、賞与込みの年収を入力してください。",
  "lesson.salary.formula": "H = A ÷ (h × w)、A = H × h × w",
  "lesson.salary.mistakes.title": "よくある間違い",
  "lesson.salary.mistakes.body":
    "働いた週だけ給与が支払われる契約では、52週のままにせず、実際の週数を入力してください。残業代、賞与、無給の休暇は別に考える必要があります。",
  "lesson.salary.limits.title": "前提と適用範囲",
  "lesson.salary.limits.body":
    "額面の給与で、週あたりの労働時間は一定、給与が支払われる週数は1～53週とします。時給は1円単位で入力し、結果は四捨五入して1円単位にします。税金、社会保険料、残業の割増賃金、最低賃金を満たすかどうかの判定は含みません。学習用の概算で、税務や労務の助言ではありません。",
  "lesson.salary.faq.q": "手取り額がわかりますか？",
  "lesson.salary.faq.a":
    "いいえ。所得税、住民税、社会保険料などの控除は計算しません。結果は控除前の額面です。",
  "lesson.salary.sources.title": "計算方法と参考資料",
  "lesson.salary.sources.body":
    "年間の労働時間を掛けるか割るかして、時給と年収を換算します。日本の賃金と労働時間の統計は、厚生労働省の「就労条件総合調査」などで公表されています：https://www.mhlw.go.jp/toukei/list/11-23.html 。上の例は、計算方法を確かめるための独立した検証例です。",
  "lesson.salary.example.1": "フルタイムの年収を時給に換算",
  "lesson.salary.example.2": "時給1,500円で1年間働く",
  "lesson.salary.example.3": "パートタイムの年収を時給に換算",
} satisfies Record<keyof typeof en, string>;
