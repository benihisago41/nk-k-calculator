import type { messages as en } from "../../topics/pythagorean";
export const messages = {
  "pythagorean.operation.missing-hypotenuse": "斜辺を求める",
  "pythagorean.operation.missing-leg": "もう一方の直角辺を求める",
  "pythagorean.field.leg-a": "直角辺 a",
  "pythagorean.field.leg-b": "直角辺 b",
  "pythagorean.field.hypotenuse": "斜辺 c",
  "pythagorean.field.known-leg": "分かっている直角辺 a",
  "pythagorean.working.missing-hypotenuse":
    "c = √({a}² + {b}²) = {hypotenuse} m",
  "pythagorean.working.missing-leg":
    "b = √({hypotenuse}² − {leg}²) = {answer} m",
  "pythagorean.visual.description":
    "直角三角形を辺の長さの比率で描きます。直角辺 a と b は直角で交わり、求めた辺は強調色で表示されます。",
  "pythagorean.visual.alternative":
    "図は直角三角形を表します。a と b は垂直な直角辺、c は直角の向かい側にある斜辺です。求めた辺には同じ計算結果が表示されます。",
  "pythagorean.error.invalid-field": "有効な辺の長さを入力してください。",
  "pythagorean.error.nonpositive-side":
    "入力する辺はすべて0より大きくしてください。",
  "pythagorean.error.impossible-triangle":
    "斜辺は既知の直角辺より長くなければなりません。",
  "pythagorean.error.output-overflow": "答えが対応範囲を超えています。",
  "pythagorean.unit.metre": "メートル（m）",
  "lesson.pythagorean.intro.title": "三平方の定理",
  "lesson.pythagorean.intro.body":
    "直角三角形では、斜辺の二乗は2つの直角辺の二乗の和に等しくなります。求める辺の種類を選んでください。入力した長さも答えもメートル単位です。",
  "lesson.pythagorean.formula.hypotenuse": "c² = a² + b²; c = √(a² + b²)",
  "lesson.pythagorean.formula.leg": "a² + b² = c²; b = √(c² − a²)（c > a）",
  "lesson.pythagorean.variable.a": "メートル単位の直角辺 a",
  "lesson.pythagorean.variable.b": "メートル単位の直角辺 b",
  "lesson.pythagorean.variable.c": "メートル単位の斜辺 c（直角の向かい側）",
  "lesson.pythagorean.example.classic": "辺が3・4・5の直角三角形",
  "lesson.pythagorean.example.missing-leg": "斜辺5 m、直角辺3 mの場合",
  "lesson.pythagorean.example.scaled": "辺が5・12・13の拡大した三角形",
  "lesson.pythagorean.example.decimal": "直角辺が1.5 mと2 mの直角三角形",
  "lesson.pythagorean.mistakes.title": "よくある間違い",
  "lesson.pythagorean.mistakes.body":
    "斜辺は必ず直角の向かい側にあり、正しく成り立つ直角三角形ではどちらの直角辺よりも長くなります。直角でない三角形にこの式を使わないでください。直角辺を求めるときは、斜辺の二乗から既知の直角辺の二乗を引きます。順序を逆にすると平方根の中が負になります。先に丸めた辺の長さで判定しないでください。成立条件は標準形式の入力値で正確に確認します。",
  "lesson.pythagorean.limits.title": "前提と精度",
  "lesson.pythagorean.limits.body":
    "求める辺は1つだけです。入力する辺は正の有限な標準形式の小数で、有効数字は最大30桁、調整後指数の絶対値は最大100です。直角辺を求める場合、入力する斜辺は既知の直角辺より厳密に長くなければなりません。等しい場合は退化した三角形となるため、許容誤差を設けずに受け付けません。10進計算と平方根は有効数字50桁で行い、中間値は表示用に丸めません。平方根の結果は近似値で、比較データの許容誤差は相対1e-12と絶対1e-12です。入力と出力の単位はメートルです。",
  "lesson.pythagorean.faq.hypotenuse.q": "斜辺はどのように見分けますか？",
  "lesson.pythagorean.faq.hypotenuse.a":
    "直角の向かい側の辺が斜辺です。退化していない直角三角形では最も長い辺になります。直角を作る2辺は直角辺です。",
  "lesson.pythagorean.faq.impossible.q":
    "斜辺と直角辺が等しい場合、なぜ受け付けないのですか？",
  "lesson.pythagorean.faq.impossible.a":
    "c が a と等しいと、b² = c² − a² = 0 となり、残りの辺の長さが0になります。これは退化した図形であり、すべての辺が正の有効な三角形ではありません。",
  "lesson.pythagorean.sources.title": "参考資料",
  "lesson.pythagorean.sources.body":
    "直角三角形の幾何と三平方の定理については、OpenStax Prealgebra 2e の図形の項目を参照してください：https://openstax.org/details/books/prealgebra-2e。定理と計算例は、独立した計算データを使って恒等式 a² + b² = c² と照合しています。",
  "pythagorean.symbol.metre": "m",
  "pythagorean.visual.side.a": "a = {value}",
  "pythagorean.visual.side.b": "b = {value}",
  "pythagorean.visual.side.c": "c = {value}",
  "pythagorean.visual.caption.missing-hypotenuse":
    "強調表示された辺が斜辺 c です",
  "pythagorean.visual.caption.missing-leg":
    "強調表示された辺が求める直角辺 b です",
  "pythagorean.visual.summary.missing-hypotenuse":
    "長さ {a} と {b} の直角辺が直角で交わり、斜辺は {answer} です。",
  "pythagorean.visual.summary.missing-leg":
    "斜辺が {hypotenuse}、直角辺が {leg} のとき、もう一方の直角辺は {answer} です。",
} satisfies Record<keyof typeof en, string>;
