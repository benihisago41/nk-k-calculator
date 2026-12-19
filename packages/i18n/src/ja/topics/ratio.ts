import type { messages as en } from "../../topics/ratio";
export const messages = {
  "ratio.operation.quotient": "1あたりに換算する",
  "ratio.operation.scale-ratio": "比を拡大・縮小する",
  "ratio.field.first": "1つ目の量（A）",
  "ratio.field.second": "2つ目の量（B）",
  "ratio.field.target": "新しい1つ目の量",
  "ratio.working.quotient":
    "{first} ÷ {second} = {answer}。したがって {first} : {second} = {answer} : 1",
  "ratio.working.scale-ratio": "{target} × {second} ÷ {first} = {answer}",
  "ratio.result": "結果",
  "ratio.unit.quotient": ": 1",
  "ratio.error.invalid-field": "すべての欄に数値を入力してください。",
  "ratio.error.invalid-domain":
    "量に負の値は指定できません。2つ目の量は0より大きくし、比の拡大・縮小では1つ目の量も0より大きくしてください。",
  "ratio.error.output-overflow": "結果が対応範囲を超えています。",
  "ratio.visual.caption": "比とそれに等しい比",
  "ratio.visual.colon": ":",
  "ratio.visual.equals": "=",
  "ratio.visual.first": "A",
  "ratio.visual.second": "B",
  "ratio.visual.unit": "Bを1とした値",
  "ratio.visual.value": "A ÷ B",
  "ratio.visual.newFirst": "新しいA",
  "ratio.visual.newSecond": "新しいB",
  "ratio.visual.summaryQuotient":
    "{first} 対 {second} は、{answer} 対 1 と同じ比です。",
  "ratio.visual.summaryScale":
    "{first} 対 {second} は、{target} 対 {answer} と同じ比です。",
  "ratio.visual.description":
    "入力した比と、計算機が求めたそれに等しい比を並べて示します。",
  "ratio.visual.alternative":
    "入力した比と、それに等しい比をイコールで結んで並べます。比を1あたりの値に換算するか、新しい1つ目の量に合わせて拡大・縮小します。正確な数値は答えと計算過程に記載されます。",
  "lesson.ratio.formula.quotient": "q = A ÷ B",
  "lesson.ratio.formula.scale-ratio": "B′ = A′ × B ÷ A",
  "lesson.ratio.variable.quotient": "比の値（Bを1としたAの量）",
  "lesson.ratio.variable.first": "1つ目の量",
  "lesson.ratio.variable.second": "2つ目の量",
  "lesson.ratio.variable.newFirst": "新しい1つ目の量",
  "lesson.ratio.variable.newSecond": "対応する新しい2つ目の量",
  "lesson.ratio.intro.title": "比が表すもの",
  "lesson.ratio.intro.body":
    "比は、順序を決めて2つの量を比較します。1つ目の量を2つ目の量で割ると、2つ目の量1単位あたりに対応する1つ目の量が分かります。比の拡大・縮小では、大きさを変えても相対的な量の関係は保たれます。",
  "lesson.ratio.meaning.title": "求めたい内容を選ぶ",
  "lesson.ratio.meaning.body":
    "「1あたりに換算する」を選ぶと、A ÷ Bで比の値を求めます。たとえば16 : 9は1.78 : 1になります。「比を拡大・縮小する」を選ぶと、元の2つの量と新しい1つ目の量から、対応する2つ目の量を求めます。たとえば16 : 9の比で幅を1,920にすると、高さは1,080です。順序と単位をそろえてください。",
  "lesson.ratio.example.0": "2と4の比較",
  "lesson.ratio.example.1": "2対3の混合比を拡大する",
  "lesson.ratio.example.2": "1つ目の量が0の場合",
  "lesson.ratio.mistakes.title": "よくある間違い",
  "lesson.ratio.mistakes.body":
    "2つの量を入れ替えると比は逆数になり、意味が変わります。単位の異なる量同士の比は割合率になるため、単位を付けて扱ってください。2対3の混合では、1つ目の材料は全体の3分の2ではなく5分の2です。",
  "lesson.ratio.limits.title": "前提と制限",
  "lesson.ratio.limits.body":
    "量に負の値は指定できません。2つ目の量は0より大きく、拡大・縮小では1つ目の量も0より大きい必要があります。循環小数は有効数字50桁で計算し、表示時にのみ丸めます。4 : 6を2 : 3にするような整数比の約分や、単位の推測は行いません。",
  "lesson.ratio.sources.title": "出典",
  "lesson.ratio.sources.body":
    "OpenStax Prealgebra 2e（比と比例）：https://openstax.org/details/books/prealgebra-2e",
  "lesson.ratio.faq.q": "量を0にできますか？",
  "lesson.ratio.faq.a":
    "1つ目の量が0の場合は有効な比較で、比の値も0です。1つ目の量が0の状態から比を拡大・縮小することは、0で割る必要があるため定義されません。",
} satisfies Record<keyof typeof en, string>;
