import type { messages as en } from "../../topics/fractions";
export const messages = {
  "lesson.fractions.unit.integer": "整数",
  "lesson.fractions.unit.rational": "正確な有理数",
  "fractions.operation.add": "分数を足す",
  "fractions.operation.subtract": "分数を引く",
  "fractions.operation.multiply": "分数を掛ける",
  "fractions.operation.divide": "分数を割る",
  "fractions.operation.reduce": "分数を約分する",
  "fractions.field.leftNumerator": "1つ目の分子",
  "fractions.field.leftDenominator": "1つ目の分母",
  "fractions.field.rightNumerator": "2つ目の分子",
  "fractions.field.rightDenominator": "2つ目の分母",
  "fractions.field.numerator": "分子",
  "fractions.field.denominator": "分母",
  "fractions.working.add": "{left} + {right} = {answer}",
  "fractions.working.subtract": "{left} − {right} = {answer}",
  "fractions.working.multiply": "{left} × {right} = {answer}",
  "fractions.working.divide": "{left} ÷ {right} = {answer}",
  "fractions.working.reduce":
    "最大公約数 {divisor} で {input} を約分すると {answer} になります。",
  "fractions.visual.description":
    "計算結果を正確な分数の式で示します。答えが小さな正の分数の場合は、1行を1とするマス目で分数の部分を塗って表示します。",
  "fractions.visual.alternative":
    "式の各項は正確な分数で表示されます。マス目の各行は等分した1つ分を表し、塗られたマスの数が分子を示します。",
  "fractions.error.invalid-integer":
    "数字と先頭の符号で整数を入力してください。",
  "fractions.error.integer-too-large": "整数の絶対値は最大1000桁です。",
  "fractions.error.zero-denominator": "分母に0は指定できません。",
  "fractions.error.division-by-zero": "0で割ることはできません。",
  "fractions.error.output-too-large":
    "正確な計算結果が出力上限の2001桁を超えています。",
  "lesson.fractions.intro.title": "正確な数としての分数",
  "lesson.fractions.intro.body":
    "分数 a/b は a を b で割った値を表し、b は0以外でなければなりません。同じ有理数を表す分数は、共通因数で約分して形を変えても値は変わりません。この計算機は整数の分子と分母で結果を正確に保ち、丸めた小数には変換しません。",
  "lesson.fractions.formula.fraction":
    "a/b + c/d = (ad + bc)/bd; a/b − c/d = (ad − bc)/bd; (a/b)(c/d) = ac/bd; (a/b) ÷ (c/d) = ad/bc",
  "lesson.fractions.variable.numerator": "符号付き整数の分子",
  "lesson.fractions.variable.denominator": "0以外の整数の分母",
  "lesson.fractions.variable.other-numerator": "2つ目の符号付き整数の分子",
  "lesson.fractions.variable.other-denominator": "2つ目の0以外の整数の分母",
  "lesson.fractions.variable.value": "分数が表す正確な値",
  "lesson.fractions.example.add": "1/2 + 1/3 = 5/6",
  "lesson.fractions.example.subtract": "1/2 − 3/4 = −1/4",
  "lesson.fractions.example.multiply": "2/3 × 9/4 = 3/2、または 1 1/2",
  "lesson.fractions.example.divide": "2/3 ÷ 4/5 = 5/6",
  "lesson.fractions.example.reduce": "−42/−56 を約分すると 3/4",
  "lesson.fractions.mixed.title": "仮分数と帯分数",
  "lesson.fractions.mixed.body":
    "符号付き仮分数では、分子の絶対値を正の分母で割ります。商が整数部分、余りが真分数の分子になります。符号は帯分数全体の前に付けます。−7/3 は −1 2/3 ではなく −2 1/3 です。符号付き n/d が正確な結果で、帯分数は同じ値を別の形で表示したものです。",
  "lesson.fractions.mistakes.title": "分数でよくある間違い",
  "lesson.fractions.mistakes.body":
    "足し算と引き算では分母をそろえ、分子を通分してから足し引きします。掛け算では分子同士、分母同士を掛けます。割り算では0でない除数の逆数を掛けます。分母同士を直接足したり、帯分数の一部だけにマイナス符号を付けたりしないでください。分子と分母がともに負なら正の値になり、−42/−56 は 3/4 に約分されます。計算機は符号を整え、答えを自動で約分します。",
  "lesson.fractions.limits.title": "正確さと入力制限",
  "lesson.fractions.limits.body":
    "符号付き整数のみ入力できます。各入力の絶対値は最大1000桁、約分後の出力の分子と分母はそれぞれ最大2001桁です。分母は0以外でなければならず、割り算では値が0の分数も指定できません。塗り分け図は、分母が小さい正の答えに限り表示されます。それ以外は正確な分数だけを表示し、小数近似は行いません。",
  "lesson.fractions.faq.denominators.q": "分母を0にできないのはなぜですか？",
  "lesson.fractions.faq.denominators.a":
    "分数は分子を分母で割ることを表します。0で割る計算は定義されないため、分母が0の分数には有理数としての値がなく、入力できません。",
  "lesson.fractions.faq.negative.q": "負の帯分数はどう書きますか？",
  "lesson.fractions.faq.negative.a":
    "符号は帯分数全体に掛かります。たとえば −7/3 は −2 1/3 で、2と3分の1の大きさを持つ負の数です。",
  "lesson.fractions.faq.zero.q": "分数の0は約分するとどうなりますか？",
  "lesson.fractions.faq.zero.a":
    "有効な0の分数はどれも 0/1 に約分されます。入力時の分母は0以外である必要があります。",
  "lesson.fractions.sources.title": "分数の参考資料",
  "lesson.fractions.sources.body":
    "基本的な分数の計算については、OpenStax Prealgebra 2e の「Multiply and Divide Fractions」https://openstax.org/books/prealgebra-2e/pages/4-2-multiply-and-divide-fractions および「Add and Subtract Fractions」https://openstax.org/books/prealgebra-2e/pages/4-3-add-and-subtract-fractions を参照してください。この教材では、この計算機の整数上限と帯分数の符号の扱いを説明しています。",
  "fractions.answer.mixed": "帯分数 {mixed}",
  "fractions.visual.caption": "分数による正確な計算",
  "fractions.visual.first": "1つ目",
  "fractions.visual.second": "2つ目",
  "fractions.visual.result": "結果",
  "fractions.visual.entered": "入力値",
  "fractions.visual.reduced": "既約分数",
  "fractions.visual.op.add": "+",
  "fractions.visual.op.subtract": "−",
  "fractions.visual.op.multiply": "×",
  "fractions.visual.op.divide": "÷",
  "fractions.visual.op.equals": "=",
  "fractions.visual.grid": "塗られた {denominator} 個の部分で1つ分",
  "fractions.visual.summary": "{equation}。結果は {answer} です。",
} satisfies Record<keyof typeof en, string>;
