import type { messages as en } from "../../topics/roi";

export const messages = {
  "unit.usd": "円",
  "unit.percent": "パーセント（%）",
  "finance.money": "¥{amount}",
  "finance.money.negative": "−¥{amount}",
  "finance.percent": "{value}%",
  "roi.operation.return": "投資収益率を計算",
  "roi.field.investment": "投資額",
  "roi.field.proceeds": "受取額",
  "roi.field.fees": "手数料・費用",
  "roi.answer.return": "投資収益率",
  "roi.working.summary":
    "(¥{proceeds} − ¥{fees} − ¥{investment}) ÷ ¥{investment} × 100 = {answer}%。",
  "roi.visual.caption": "投資額と回収額",
  "roi.visual.investment": "投資額",
  "roi.visual.net": "手数料を引いた受取額",
  "roi.visual.profit": "利益",
  "roi.visual.loss": "損失",
  "roi.visual.summary":
    "投資額 {investment} に対して、手数料を引いた受取額は {net} です。損益は {profit}、収益率は {answer} です。",
  "roi.visual.note":
    "1年あたりに直していない総収益率です。配当、税金、運用期間は含みません。投資の助言ではありません。",
  "roi.visual.description":
    "投資額、手数料を引いた受取額、利益または損失を、同じ目盛りの棒で比べます。",
  "roi.visual.alternative":
    "投資額、手数料を引いた受取額、利益または損失は、棒グラフの横に正確な円の額で示します。",
  "roi.error.invalid-field":
    "金額は1円単位で入力してください。投資額は0より大きくしてください。",
  "roi.error.out-of-range": "対応する範囲内の値を入力してください。",
  "roi.error.output-overflow": "結果が対応する数値の範囲を超えています。",
  "lesson.roi.intro.title": "投資収益率（ROI）",
  "lesson.roi.intro.body":
    "投資収益率は、利益または損失を投資額に対する割合で示します。規模の違う投資を比べる助けになりますが、リスクや投資した期間は表しません。",
  "lesson.roi.method.title": "金額を入力する",
  "lesson.roi.method.body":
    "最初の投資額と、売却などで受け取った総額を入力します。手数料は別の欄に入力すると、受取額から一度だけ差し引きます。",
  "lesson.roi.formula": "ROI = (G − F − I) ÷ I × 100",
  "lesson.roi.mistakes.title": "よくある間違い",
  "lesson.roi.mistakes.body":
    "手数料を引く前の受取額を利益と考えないでください。受取額からすでに費用が引かれている場合は、二重に引かないよう手数料を0にします。",
  "lesson.roi.limits.title": "前提と適用範囲",
  "lesson.roi.limits.body":
    "単純な総収益率で、1年あたりには直しません。手数料が受取額を超えると、損失が投資額を上回ることがあります。税金、配当、お金が出入りする時期、リスクは考慮しません。学習用の概算で、金融・税務・投資の助言ではありません。",
  "lesson.roi.faq.q": "これは年利ですか？",
  "lesson.roi.faq.a":
    "いいえ。結果が20%なら、期間が1か月でも数年でも、その投資全体での収益率です。",
  "lesson.roi.sources.title": "計算方法と参考資料",
  "lesson.roi.sources.body":
    "ROIは、純利益を投資額で割り、100を掛けて求めます。投資のリスクや手数料など、お金に関する基礎知識は、金融経済教育推進機構（J-FLEC）で学べます：https://www.j-flec.go.jp/ 。上の例は、式を確かめるための独立した検証例です。",
  "lesson.roi.example.1": "手数料を差し引いて売却",
  "lesson.roi.example.2": "損失が出た場合",
  "lesson.roi.example.3": "損益なし",
} satisfies Record<keyof typeof en, string>;
