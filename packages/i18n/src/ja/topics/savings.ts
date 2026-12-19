import type { messages as en } from "../../topics/savings";

export const messages = {
  "unit.usd": "円",
  "unit.percent": "パーセント（%）",
  "finance.money": "¥{amount}",
  "finance.money.negative": "−¥{amount}",
  "finance.percent": "{value}%",
  "savings.operation.save": "貯蓄額を試算",
  "savings.field.principal": "最初の残高",
  "savings.field.deposit": "毎月の積立額",
  "savings.field.annualRate": "金利（年）",
  "savings.field.months": "積立期間",
  "savings.unit.months": "月数（か月）",
  "savings.answer.save": "積立終了時の残高",
  "savings.working.summary":
    "最初の ¥{principal} から始め、残高 × (1 + {annualRate}/1200) + ¥{deposit} を{months}か月繰り返します。最初の残高と積立額の合計 = ¥{reference}。最後に一度だけ1円単位に丸めた残高 = ¥{answer}。",
  "savings.visual.caption": "積立終了時の残高の内訳",
  "savings.visual.total": "最終残高",
  "savings.visual.starting": "最初の残高",
  "savings.visual.deposits": "積立額の合計",
  "savings.visual.interest": "利息",
  "savings.visual.summary":
    "最終残高 {answer} の内訳は、最初の残高 {starting}、積立額 {deposits}、利息 {interest} です。",
  "savings.visual.note":
    "金利一定・月末積立を仮定した概算です。手数料、税金、引き出しは含みません。金融の助言ではありません。",
  "savings.visual.description":
    "最終残高を、最初の残高、積立額の合計、利息に分けて1本の棒で示します。",
  "savings.visual.alternative":
    "3つの内訳と最終残高は、棒グラフの横に正確な円の額で表示します。",
  "savings.error.invalid-field":
    "金額は1円単位で、その他は桁区切りのない数値で入力してください。",
  "savings.error.out-of-range":
    "金利は0～100%、期間は1～1,200か月で入力してください。",
  "savings.error.output-overflow":
    "試算した残高が対応する金額の範囲を超えています。",
  "lesson.savings.intro.title": "毎月の積立で貯蓄する",
  "lesson.savings.intro.body":
    "最初の残高が少なくても、毎月の積立を続けると残高は着実に増えます。この試算では、その月の利息を加えたあと、毎月末に積立額を加えます。",
  "lesson.savings.method.title": "金額と前提を入力する",
  "lesson.savings.method.body":
    "今の残高、毎月同額の積立額、名目年利、月数を入力します。月ごとの利率は年利を12で割って求めます。複利の効果を含めた年換算利回りとは違う数値です。",
  "lesson.savings.formula": "残高 = Pqⁿ + D(1 + q + … + qⁿ⁻¹)、q = 1 + R/1200",
  "lesson.savings.mistakes.title": "よくある間違い",
  "lesson.savings.mistakes.body":
    "年換算利回りを、そのまま名目年利として入力しないでください。月の初めに積み立てる場合は、さらに1か月分の利息が付きます。",
  "lesson.savings.limits.title": "前提と適用範囲",
  "lesson.savings.limits.body":
    "金額は円で、金利一定、月末積立を前提とします。引き出し、手数料、税金は含みません。日本では預金の利息に原則として税金がかかるため、手取りはこの結果より少なくなります。計算の途中では端数を残し、最後に一度だけ丸めるため、毎月や半年ごとに利息を付ける口座とは差が出る場合があります。学習用の概算で、金融・税務・投資の助言ではありません。",
  "lesson.savings.faq.q": "積み立てたお金も結果に含まれますか？",
  "lesson.savings.faq.a":
    "はい。最初の残高、毎月の積立額、試算した利息をすべて含みます。",
  "lesson.savings.sources.title": "計算方法と参考資料",
  "lesson.savings.sources.body":
    "毎月の複利と等比数列の和を使って計算します。積立と運用の試算は、金融庁の「つみたてシミュレーター」でも確認できます：https://www.fsa.go.jp/policy/nisa2/tsumitate-simulator/ 。前提が違うと結果も変わります。上の例は、計算方法を確かめるための独立した検証例です。",
  "lesson.savings.example.1": "利息なしで1年間積み立てる",
  "lesson.savings.example.2":
    "1か月：100,000円に年利12%の利息が付き、10,000円を積立",
  "lesson.savings.example.3":
    "2か月：100,000円に年利12%の利息が付き、毎月10,000円を積立",
} satisfies Record<keyof typeof en, string>;
