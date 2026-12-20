import type { messages as en } from "../../topics/average";
export const messages = {
  "average.operation.mean": "平均値",
  "average.operation.median": "中央値",
  "average.operation.mode": "最頻値",
  "average.field.values": "値（セミコロン区切り）",
  "average.field.count": "個数",
  "average.field.sum": "合計",
  "average.working.mean": "合計 {sum} ÷ {count} 個の値 = {answer}",
  "average.working.median":
    "{count} 個の値（合計 {sum}）を並べ替えた中央の値は {answer}",
  "average.working.mode":
    "{count} 個の値（合計 {sum}）で最も多く現れる値は {answer}",
  "average.result": "結果",
  "average.error.invalid-field":
    "1〜100個の数値をセミコロンで区切って入力してください。例：4;7;7;9。",
  "average.error.invalid-domain":
    "最頻値は1つに定まりません。どの値も繰り返されないか、最多の値が複数あります。",
  "average.error.output-overflow": "結果が対応範囲を超えています。",
  "average.visual.caption": "入力値と平均値・中央値・最頻値",
  "average.visual.mean": "平均値",
  "average.visual.median": "中央値",
  "average.visual.mode": "最頻値",
  "average.visual.join": "{first} · {second}",
  "average.visual.summary":
    "{min}から{max}までの{count}個の値をドット図で示します。平均値 {mean}、中央値 {median}{modeText}。",
  "average.visual.summaryMode": "、最頻値 {mode}",
  "average.visual.noMode":
    "最頻値は1つに定まりません。値が繰り返されないか、最多の値が複数あります。",
  "average.visual.description":
    "ドット図では、繰り返される値を縦に積み重ね、平均値・中央値・最頻値を印で示します。",
  "average.visual.alternative":
    "数直線上の各値を点で示し、同じ値は縦に積み重なります。ラベル付きの印で平均値、中央値、最頻値を示し、選択した値を強調します。正確な数値は答えと計算過程に表示されます。",
  "lesson.average.formula.mean": "x̄ = Σxᵢ ÷ n",
  "lesson.average.formula.median": "M = x₍₁₎ ≤ … ≤ x₍ₙ₎ の中央の値",
  "lesson.average.formula.mode": "Mo = 最も多く現れる値",
  "lesson.average.variable.mean": "平均値",
  "lesson.average.variable.median": "中央値",
  "lesson.average.variable.mode": "最頻値",
  "lesson.average.variable.value": "一覧に含まれる値",
  "lesson.average.variable.sorted": "小さい順に並べた値",
  "lesson.average.variable.count": "値の個数",
  "lesson.average.intro.title": "平均値・中央値・最頻値から分かること",
  "lesson.average.intro.body":
    "データには複数の異なる中心値があります。平均値はすべての観測値のつり合いを示し、中央値は並べたときの中央を示し、最頻値は最も多く現れる値を示します。これらの違いから、偏りや外れ値が分かることがあります。",
  "lesson.average.meaning.title": "必要な中心値を選ぶ",
  "lesson.average.meaning.body":
    "同じ単位の値を1〜100個、セミコロンで区切って入力します。算術的なつり合いを見るなら平均値、極端に大きい値や小さい値の影響を抑えたいなら中央値、最もよく現れる値を知りたいなら最頻値を選びます。すべての値を同じ重みで扱います。",
  "lesson.average.example.0": "2、4、6の平均値",
  "lesson.average.example.1": "1、2、8、9の中央値",
  "lesson.average.example.2": "2、4、4、6の最頻値",
  "lesson.average.mistakes.title": "よくある間違い",
  "lesson.average.mistakes.body":
    "グループの個数が同じでない場合、平均値同士を単純に平均しないでください。中央値を求める前に値を並べ替え、個数が偶数なら中央2値の平均を使います。最頻値は最大の値ではありません。最多の頻度が同率の値や、繰り返される値がない一覧には単一の最頻値がなく、計算できません。",
  "lesson.average.limits.title": "前提と制限",
  "lesson.average.limits.body":
    "これは重み付けをしない記述統計の計算です。欠損値は意図的に除いてください。最頻値は、少なくとも2回出現する値の中に最多が1つだけある場合に求められます。同率の場合、いずれか1つを選ぶことはありません。値は有効数字最大30桁、内部計算は50桁で扱い、答えは表示時に小数第2位まで丸めます。",
  "lesson.average.sources.title": "出典",
  "lesson.average.sources.body":
    "OpenStax Introductory Statistics 2e（記述統計）：https://openstax.org/details/books/introductory-statistics-2e",
  "lesson.average.faq.q": "平均値と中央値が異なるのはなぜですか？",
  "lesson.average.faq.a":
    "極端に大きい値や小さい値は合計に加わるため、平均値を動かします。中央値は値の順序と中央の位置で決まるため、影響が小さいことがよくあります。",
} satisfies Record<keyof typeof en, string>;
