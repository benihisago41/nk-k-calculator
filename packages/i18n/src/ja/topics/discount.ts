import type { messages as en } from "../../topics/discount";

export const messages = {
  "discount.operation.salePrice": "割引後の価格を求める",
  "discount.operation.discountPercent": "割引率を求める",
  "discount.field.original": "元の価格",
  "discount.field.discount": "割引率",
  "discount.field.sale": "割引後の価格",
  "unit.usd": "円",
  "unit.percent": "パーセント（%）",
  "discount.working.saved": "¥{original} × {rate}% = 割引額 ¥{saved}",
  "discount.working.sale": "¥{original} − ¥{saved} = ¥{sale}",
  "discount.working.savedAmount": "¥{original} − ¥{sale} = 割引額 ¥{saved}",
  "discount.working.percent": "¥{saved} ÷ ¥{original} × 100 = {percent}%",
  "discount.format.money": "¥{amount}",
  "discount.format.percent": "{amount}%",
  "discount.visual.caption": "支払額と割引額",
  "discount.visual.captionRise": "元の価格と新しい価格",
  "discount.visual.total": "元の価格",
  "discount.visual.paid": "支払額",
  "discount.visual.savedPart": "割引額",
  "discount.visual.original": "元の価格",
  "discount.visual.new": "新しい価格",
  "discount.visual.summary":
    "元の価格 {original} のうち、支払う額は {sale}、割引額は {saved} です。",
  "discount.visual.summaryRise":
    "元の価格は {original}、新しい価格は {sale} で、差は {change} です。",
  "discount.visual.description":
    "元の価格を、支払う部分と割引される部分に分けて示します。",
  "discount.visual.alternative":
    "棒グラフは元の価格を割引後の価格と割引額に分けます。新しい価格が元の価格より高い場合は、2本の棒で価格を比較します。正確な金額は答えと計算過程にも表示されます。",
  "discount.error.invalid-field": "有効な数値を入力してください。",
  "discount.error.zero-denominator": "元の価格を0にはできません。",
  "discount.error.output-overflow": "答えが対応範囲を超えています。",
  "lesson.discount.intro.title": "割引のしくみ",
  "lesson.discount.intro.body":
    "p%の割引では、元の価格の100分のpを差し引きます。割引額は元の価格に p ÷ 100 を掛けた金額で、割引後の価格は元の価格から割引額を引いた残りです。元の価格と割引後の価格から、割引率を逆算することもできます。",
  "lesson.discount.meaning.title": "求めたい内容を選ぶ",
  "lesson.discount.meaning.body":
    "「15%引き」などの表示から支払額と割引額を知りたい場合は「割引後の価格を求める」を使います。「3割引」は30%と入力してください。元の価格と新しい価格がわかっていて、何%引きかを知りたい場合は「割引率を求める」を使います。割合の基準は常に元の価格です。",
  "lesson.discount.formula.salePrice": "S = P − P × d ÷ 100",
  "lesson.discount.formula.discountPercent": "d = (P − S) ÷ P × 100%",
  "lesson.discount.variable.original": "元の価格",
  "lesson.discount.variable.rate": "割引率",
  "lesson.discount.variable.sale": "割引後の価格",
  "lesson.discount.example.fifteen": "8,000円の15%引き",
  "lesson.discount.example.cents": "1,999円の30%引き（1円未満の端数が出る例）",
  "lesson.discount.example.markup": "負の割引率（値上げ）",
  "lesson.discount.example.percent": "20,000円から15,000円への値下げ",
  "lesson.discount.mistakes.title": "よくある間違い",
  "lesson.discount.mistakes.body":
    "価格から割合の数値をそのまま引かないでください。8,000円の15%引きは、8,000 − 15 ではありません。まず価格の15%を計算します。割引を続けて適用しても、割合は単純に足せません。20%引きの後に10%引きすると、2回目は値下げ後の価格にかかるため、合計は30%引きではなく28%引きです。",
  "lesson.discount.limits.title": "前提と数値の制限",
  "lesson.discount.limits.body":
    "入力できるのは有効数字30桁までの数値です。計算は途中で丸めず、金額は表示するときに四捨五入して1円単位にします。実際の店舗では、1円未満を切り捨てるなど丸め方が違う場合があります。消費税、送料、クーポンは含みません。税抜と税込のどちらの価格で割引されるかを確かめてください。100%を超える割引や負の割引率も入力でき、その場合は割引後の価格が負になったり値上げになったりします。",
  "lesson.discount.faq.stack.q": "2つの割引率は足し合わせられますか？",
  "lesson.discount.faq.stack.a":
    "いいえ。それぞれの割引は、前の割引の後に残った価格にかかります。前回の割引後の価格を次の元の価格として、順に計算してください。",
  "lesson.discount.faq.zero.q": "元の価格を0にできないのはなぜですか？",
  "lesson.discount.faq.zero.a":
    "割引率は元の価格に対する割合で、0で割る計算はできないためです。割引後の価格を求める計算では、元の価格を0にできます。",
  "lesson.discount.faq.negative.q": "負の割引率は何を意味しますか？",
  "lesson.discount.faq.negative.a":
    "値上げを意味します。たとえば5,000円を−10%割引すると5,500円になります。割引後の価格が元の価格を上回る場合も同じ考え方です。",
  "lesson.discount.sources.title": "参考資料と関連する計算機",
  "lesson.discount.sources.body":
    "式は基本的な割合の関係です。詳しくは OpenStax『Prealgebra 2e』6.4節（英語）を参照してください：https://openstax.org/books/prealgebra-2e/pages/6-4-solve-sales-tax-commission-and-discount-applications 。例はこのサイトで作成し、別の方法で計算して確かめています。パーセント計算と増減率計算も参照してください。",
} satisfies Record<keyof typeof en, string>;
