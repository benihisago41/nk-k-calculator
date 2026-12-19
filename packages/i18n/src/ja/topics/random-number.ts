import type { messages as en } from "../../topics/random-number";

export const messages = {
  "random-number.operation.seeded-integer": "整数を選ぶ",
  "random-number.field.minimum": "最小値",
  "random-number.field.maximum": "最大値",
  "random-number.field.seed": "シード",
  "random-number.field.nextSeed": "次のシード",
  "random-number.working.seeded-integer":
    "シード{seed} → {nextSeed}；{minimum} + ({nextSeed} mod ({maximum} − {minimum} + 1)) = {answer}。続けて選ぶには、次のシードに{nextSeed}を使います。",
  "random-number.result": "結果",
  "random-number.error.invalid-field": "すべての欄に整数を入力してください。",
  "random-number.error.invalid-domain":
    "−1,000,000,000～1,000,000,000の整数で、最小値は最大値以下にしてください。シードは1～2,147,483,646です。",
  "random-number.error.output-overflow": "結果が対応範囲を超えています。",
  "random-number.visual.caption": "範囲の中で選ばれた位置",
  "random-number.visual.pick": "選ばれた数",
  "random-number.visual.range":
    "{minimum}から{maximum}までの整数{count}個が候補です。別の数を選ぶにはシードを変えます。",
  "random-number.visual.summary":
    "選ばれた{answer}は、整数{count}個を含む{minimum}～{maximum}の範囲にあります。",
  "random-number.visual.description":
    "最小値から最大値までの範囲に、選ばれた数の位置を示します。",
  "random-number.visual.alternative":
    "最小値から最大値までの数直線に、選ばれた数の印を付けています。正確な数値は答えと計算手順に示しています。",
  "lesson.random-number.formula.seeded-integer":
    "s′ = (16807 × s) mod 2147483647; r = a + (s′ mod (b − a + 1))",
  "lesson.random-number.variable.result": "選ばれた数",
  "lesson.random-number.variable.seed": "シード",
  "lesson.random-number.variable.nextSeed": "次のシード",
  "lesson.random-number.variable.min": "最小値",
  "lesson.random-number.variable.max": "最大値",
  "lesson.random-number.intro.title": "再現できる乱数",
  "lesson.random-number.intro.body":
    "シードと範囲が同じなら、必ず同じ数を選びます。例題の再現、気軽なゲーム、繰り返し見せる実演などに役立ちます。シードを変えると、別の数が決まります。",
  "lesson.random-number.meaning.title": "範囲とシード",
  "lesson.random-number.meaning.body":
    "候補にする整数の最小値と最大値（どちらも含む）と、1～2,147,483,646のシードを入力します。範囲とシードが同じなら結果も同じなので、あとで確認したり、ほかの人と共有したりできます。別の数を選ぶには、シードを変えるか、計算手順に表示される次のシードを入力します。時計や端末の乱数は使いません。",
  "lesson.random-number.example.0": "シード1、範囲1～6",
  "lesson.random-number.example.1": "候補が1個だけの範囲10～10",
  "lesson.random-number.example.2": "シード2、範囲0～9",
  "lesson.random-number.mistakes.title": "よくある間違い",
  "lesson.random-number.mistakes.body":
    "同じシードを使えば、意図どおり同じ結果になります。最大値も候補に含まれます。この簡易な生成方法は予測が可能で、剰余によるわずかな偏りもあります。セキュリティ、抽選、統計の標本抽出、公平性の証明が必要な判断には使わないでください。",
  "lesson.random-number.limits.title": "前提と制限",
  "lesson.random-number.limits.body":
    "Park–Millerの漸化式（次の値 = シード × 16807 mod 2147483647）を使い、最小値 +（次の値 mod 範囲の個数）を結果とします。学習用の擬似乱数であり、真の乱数や暗号用の乱数ではありません。結果は必ず、両端を含む指定範囲に収まります。入力は有効数字30桁まで、内部計算は50桁で行い、表示のための丸めは計算に影響しません。",
  "lesson.random-number.sources.title": "出典",
  "lesson.random-number.sources.body":
    "Park and Miller, Random Number Generators: Good Ones Are Hard to Find, Communications of the ACM 31 (1988)。漸化式と、例題で使う剰余の計算はこのページに明記しています。",
  "lesson.random-number.faq.q":
    "もう一度計算しても同じ数になるのはなぜですか？",
  "lesson.random-number.faq.a":
    "結果を再現できるように作られているためです。表示された次のシードを入力するか、別のシードを選ぶと、次の数に進みます。",
} satisfies Record<keyof typeof en, string>;
