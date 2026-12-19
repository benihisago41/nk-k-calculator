import type { messages as en } from "../../topics/retirement";

export const messages = {
  "unit.usd": "円",
  "unit.percent": "パーセント（%）",
  "finance.money": "¥{amount}",
  "finance.money.negative": "−¥{amount}",
  "finance.percent": "{value}%",
  "retirement.operation.project": "老後資金の積立を試算",
  "retirement.field.balance": "現在の貯蓄額",
  "retirement.field.contribution": "毎年の積立額",
  "retirement.field.annualRate": "年間の運用利回り",
  "retirement.field.years": "退職までの年数",
  "retirement.unit.years": "年数（年）",
  "retirement.answer.project": "退職時の資産額",
  "retirement.working.summary":
    "¥{balance} から始め、毎年 (1 + {annualRate}/100) を掛けて ¥{contribution} を加える計算を{years}回繰り返します。貯蓄額と積立額の合計 = ¥{reference}。最後に一度だけ1円単位に丸めた試算額 = ¥{answer}。",
  "retirement.visual.caption": "試算した資産額の内訳",
  "retirement.visual.total": "試算した資産額",
  "retirement.visual.starting": "現在の貯蓄額",
  "retirement.visual.contributions": "積立額の合計",
  "retirement.visual.growth": "運用による増加分",
  "retirement.visual.summary":
    "試算した資産額 {answer} の内訳は、現在の貯蓄額 {starting}、積立額 {contributions}、運用による増加分 {growth} です。",
  "retirement.visual.note":
    "利回り一定・年末積立を仮定した名目額の試算です。手数料、税金、物価上昇、相場の変動は含みません。投資の助言ではありません。",
  "retirement.visual.description":
    "試算した資産額を、現在の貯蓄額、積立額の合計、運用による増加分に分けて1本の棒で示します。",
  "retirement.visual.alternative":
    "3つの内訳と試算した資産額は、棒グラフの横に正確な円の額で表示します。",
  "retirement.error.invalid-field":
    "金額は1円単位で、その他は桁区切りのない数値で入力してください。",
  "retirement.error.out-of-range":
    "利回りは0～100%、年数は1～100年で入力してください。",
  "retirement.error.output-overflow":
    "試算額が対応する金額の範囲を超えています。",
  "lesson.retirement.intro.title": "老後資金の積立試算",
  "lesson.retirement.intro.body":
    "今ある貯蓄と毎年の積立が、将来いくらになるかを試算します。その金額で老後の生活に足りるかを判断するものではなく、運用の成果を保証するものでもありません。",
  "lesson.retirement.method.title": "金額と前提を入力する",
  "lesson.retirement.method.body":
    "今の老後資金、毎年同額の積立額、一定と仮定した利回り、退職までの年数を入力します。積立は毎年の年末に加えます。",
  "lesson.retirement.formula":
    "Bから始めて、t回繰り返す：残高 ← 残高 × (1 + R/100) + C",
  "lesson.retirement.mistakes.title": "よくある間違い",
  "lesson.retirement.mistakes.body":
    "将来の名目額は、今の購買力と同じではありません。年の初めに積み立てる場合は、その分だけ長く運用されます。一定の利回りは仮定であり、保証された利益と考えないでください。",
  "lesson.retirement.limits.title": "前提と適用範囲",
  "lesson.retirement.limits.body":
    "金額は円、利回りは0～100%で一定、期間は1～100年、積立は年末です。手数料、税金、物価上昇、NISAやiDeCoの上限額、取り崩し、相場の変動は含みません。公的年金の受給額も計算しません。学習用の概算で、金融・税務・投資の助言ではありません。",
  "lesson.retirement.faq.q": "老後の生活設計にそのまま使えますか？",
  "lesson.retirement.faq.a":
    "いいえ。これは資産を積み立てる段階だけの試算です。生活設計には、支出、公的年金、寿命、物価、税金、運用の不確実さも考える必要があります。",
  "lesson.retirement.sources.title": "計算方法と参考資料",
  "lesson.retirement.sources.body":
    "1年分の複利計算のあとに年末の積立を加える計算を繰り返します。積立と運用の試算は、金融庁の「つみたてシミュレーター」でも確認できます：https://www.fsa.go.jp/policy/nisa2/tsumitate-simulator/ 。積立の時期や複利の回数が違うため、結果は一致しないことがあります。上の例は、計算方法を確かめるための独立した検証例です。",
  "lesson.retirement.example.1": "利回り0%で10年間積み立てる",
  "lesson.retirement.example.2": "利回り10%で1年間",
  "lesson.retirement.example.3": "利回り10%で2回積み立てる",
} satisfies Record<keyof typeof en, string>;
