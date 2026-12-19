import type { messages as en } from "../../topics/inflation";

export const messages = {
  "unit.usd": "円",
  "unit.percent": "パーセント（%）",
  "finance.money": "¥{amount}",
  "finance.money.negative": "−¥{amount}",
  "finance.percent": "{value}%",
  "inflation.operation.future-cost": "将来の価格",
  "inflation.operation.purchasing-power": "お金の購買力",
  "inflation.field.amount": "金額",
  "inflation.field.annualRate": "物価上昇率（年）",
  "inflation.field.years": "年数",
  "inflation.unit.years": "年数（年）",
  "inflation.answer.future-cost": "将来の価格",
  "inflation.answer.purchasing-power": "今の価値に直した金額",
  "inflation.working.summary":
    "{question}：物価の倍率は (1 + {annualRate}/100)^{years} です。将来の価格は ¥{amount} にこの倍率を掛け、購買力は ¥{amount} をこの倍率で割ります。1円単位に丸めると ¥{answer} です。",
  "inflation.visual.future-cost.caption": "同じ買い物の今と{years}年後の価格",
  "inflation.visual.future-cost.before": "今の価格",
  "inflation.visual.future-cost.after": "{years}年後の価格",
  "inflation.visual.future-cost.summary":
    "今 {amount} のものは、{years}年後には {answer} になります。",
  "inflation.visual.purchasing-power.caption":
    "将来受け取るお金で、今の何円分を買えるか",
  "inflation.visual.purchasing-power.before": "{years}年後に受け取る金額",
  "inflation.visual.purchasing-power.after": "今の価値",
  "inflation.visual.purchasing-power.summary":
    "{years}年後に受け取る {amount} で買えるものは、今の {answer} 分です。",
  "inflation.visual.note":
    "物価上昇率が一定という仮定の試算です。公式の物価指数や将来の予測ではありません。",
  "inflation.visual.description":
    "入力した金額と、物価の変化を反映した金額を、同じ目盛りの2本の棒で比べます。",
  "inflation.visual.alternative":
    "2つの金額は、棒グラフの横に正確な円の額で表示します。",
  "inflation.error.invalid-field":
    "金額は1円単位で、上昇率は桁区切りのない数値で入力してください。",
  "inflation.error.out-of-range":
    "物価上昇率は0～100%、年数は0～100年で入力してください。",
  "inflation.error.output-overflow": "結果が対応する金額の範囲を超えています。",
  "lesson.inflation.intro.title": "物価の上昇とお金の購買力",
  "lesson.inflation.intro.body":
    "物価が上がると、同じものを買うのに必要な金額が増えます。反対に、金額が変わらない現金で買えるものは減ります。この2つは、一定の上昇率を仮定した同じ計算を、逆の向きから見たものです。",
  "lesson.inflation.method.title": "知りたいことを選んで入力する",
  "lesson.inflation.method.body":
    "今の価格が将来いくらになるかは「将来の価格」、将来受け取る決まった金額が今の何円分にあたるかは「お金の購買力」を選びます。年率は一定の仮の値を入力します。過去の消費者物価指数の実績ではありません。",
  "lesson.inflation.formula":
    "将来の価格 = A × (1 + R/100)ᵗ。今の価値 = A ÷ (1 + R/100)ᵗ。",
  "lesson.inflation.mistakes.title": "よくある間違い",
  "lesson.inflation.mistakes.body":
    "上昇率を年数分だけ単純に足し引きしないでください。物価の変化は毎年積み重なります。また、将来の価格は掛け算、購買力は割り算で求めます。",
  "lesson.inflation.limits.title": "前提と適用範囲",
  "lesson.inflation.limits.body":
    "金額は円、物価上昇率は0～100%、年数は0～100年の整数です。最新の物価指数や予測は含みません。物価が下がる場合（デフレ）は対象外です。学習用の概算で、金融・税務・投資の助言ではありません。",
  "lesson.inflation.faq.q": "最新の物価上昇率を使っていますか？",
  "lesson.inflation.faq.a":
    "いいえ。入力した率をそのまま使います。実際の物価上昇率は時期によって変わり、食料や家賃など品目によっても違います。",
  "lesson.inflation.sources.title": "計算方法と参考資料",
  "lesson.inflation.sources.body":
    "一定の年率を毎年積み重ねて計算します。日本の物価の動きは、総務省統計局の消費者物価指数（CPI）で確認できます：https://www.stat.go.jp/data/cpi/ 。この計算機はそのデータを使っていません。上の例は、式を確かめるための独立した検証例です。",
  "lesson.inflation.example.1": "年10%で2年後の価格",
  "lesson.inflation.example.2": "物価が上がった後の現金の購買力",
  "lesson.inflation.example.3": "物価が変わらない場合",
} satisfies Record<keyof typeof en, string>;
