import type { messages as en } from "../../topics/percentage-change";
export const messages = {
  "unit.percent": "パーセント（%）",
  "percentage-change.operation.change": "変化率を求める",
  "percentage-change.field.oldValue": "変更前の値",
  "percentage-change.field.newValue": "変更後の値",
  "percentage-change.working.change":
    "{oldValue} から {newValue} への差は {delta}、変化率は {delta} ÷ {oldValue} × 100 = {percentage}% です。{interpretation}",
  "percentage-change.working.negativeBaselineNote":
    "基準値が負の場合、変化率が正でも変更後の値が大きいとは限りません。",
  "percentage-change.working.standardBaselineNote":
    "変更前の値を基準値とします。",
  "percentage-change.visual.description":
    "同じ目盛りの2本の棒で変更前と変更後を比べます。その差が、変更前の値を基準に計算する変化率です。",
  "percentage-change.visual.alternative":
    "比較図には基準となる変更前の値、変更後の値、符号付きの差と変化率が示されます。変更前の値が負の場合、変化率の符号だけでは変更後の値が大きいか判断できません。",
  "percentage-change.error.invalid-field":
    "有効な符号付き小数を入力してください。",
  "percentage-change.error.zero-baseline":
    "基準が0の場合、変化率を定義できないため、変更前の値には0を指定できません。",
  "percentage-change.error.output-overflow":
    "差または変化率が対応する数値範囲を超えています。",
  "lesson.percentage-change.intro.title": "基準値と変更後の値を比べる",
  "lesson.percentage-change.intro.body":
    "変化率は、0以外の変更前の値を基準にした符号付きの差を表します。この計算機は実際の差と変化率の両方を表示します。両方を見ることで、変化の向きや大きさと、割合の基準を区別できます。",
  "lesson.percentage-change.formula.change":
    "Δ = N − O; c = (N − O) ÷ O × 100%",
  "lesson.percentage-change.variable.old": "変更前の符号付き基準値（O ≠ 0）",
  "lesson.percentage-change.variable.new": "変更後の符号付きの値",
  "lesson.percentage-change.variable.delta": "符号付きの差（変更後 − 変更前）",
  "lesson.percentage-change.variable.change":
    "変更前の基準値に対する符号付き変化率",
  "lesson.percentage-change.example.increase": "100から125への変化",
  "lesson.percentage-change.example.negative-toward-zero":
    "−100から−50への変化",
  "lesson.percentage-change.example.negative-away-zero": "−100から−150への変化",
  "lesson.percentage-change.example.to-zero": "50から0への変化",
  "lesson.percentage-change.interpretation.title": "符号付き基準値で読み解く",
  "lesson.percentage-change.interpretation.body":
    "分母には変更前の値そのものを使い、絶対値は使いません。基準値が正なら、変化率と差の符号は一致します。基準値が負なら符号は逆になります。−100から−50では差が+50、変化率が−50%です。−100から−150では差が−50、変化率が+50%です。そのため、基準値が負の場合、変化率が正でも変更後の値が大きいとは限りません。差と基準値の符号の両方を確認してください。",
  "lesson.percentage-change.mistakes.title": "解釈でよくある間違い",
  "lesson.percentage-change.mistakes.body":
    "変更後の値や変更前の値の絶対値で割らないでください。この計算では符号付きの変更前の値を基準にします。変化率を変更後の値や差の絶対値と混同しないでください。基準値が負なら、正の変化率が必ず増加を意味するわけではありません。変化率とともに実際の差も確認してください。",
  "lesson.percentage-change.limits.title": "前提と数値の制限",
  "lesson.percentage-change.limits.body":
    "入力は共通の30桁有効数字の解析器で読み取る、符号付きの標準形式の小数です。計算には有効数字50桁のDecimal精度を使い、基準値の符号を維持します。変更前の値が0の場合は受け付けません。共通の10進指数上限を超える結果も受け付けません。この算術上の約束は、現実の数量が有益、有害、または比率尺度として意味を持つかを決めるものではありません。",
  "lesson.percentage-change.faq.baseline.q":
    "正の変化率が増加を意味しない場合があるのはなぜですか？",
  "lesson.percentage-change.faq.baseline.a":
    "式では符号付きの差を変更前の値で割ります。変更前の値が負だと、変化率の符号は差と逆になります。−100から−150では差が負でも変化率は正です。実際の差と両方の値を確認してください。",
  "lesson.percentage-change.faq.zero.q":
    "変更前の値が0だと計算できないのはなぜですか？",
  "lesson.percentage-change.faq.zero.a":
    "変化率の式では変更前の値を基準として割ります。0で割ることは定義されないため、この基準の取り方では0からの有限な変化率を定義できません。",
  "lesson.percentage-change.faq.negative.q":
    "基準値が負の場合、絶対値を使いますか？",
  "lesson.percentage-change.faq.negative.a":
    "いいえ。分母には符号付きの変更前の値を使います。絶対値に置き換えると別の指標になり、この計算で使う基準の取り方が分からなくなります。",
  "lesson.percentage-change.sources.title": "式の参考資料",
  "lesson.percentage-change.sources.body":
    "変化率の計算方法は、OpenStax Prealgebra 2e の6.3節「Solve General Applications of Percent」で説明されている、基準に対する差の比率に沿っています：https://openstax.org/books/prealgebra-2e/pages/6-3-solve-general-applications-of-percent。符号付き基準値の解釈と例は、この計算機向けに明示しています。この式は結果の良し悪しを判断するものではありません。",
  "percentage-change.answer.delta": "差 {delta}",
  "percentage-change.visual.caption": "変更前の値と変更後の値",
  "percentage-change.visual.old": "変更前の値",
  "percentage-change.visual.new": "変更後の値",
  "percentage-change.visual.increase":
    "{magnitude} の増加です。これは変更前の値の {magnitudePercent}% に当たります。",
  "percentage-change.visual.decrease":
    "{magnitude} の減少です。これは変更前の値の {magnitudePercent}% に当たります。",
  "percentage-change.visual.increase.negative":
    "{magnitude} の増加です。負の変更前の値を基準にすると {percentage}% です。",
  "percentage-change.visual.decrease.negative":
    "{magnitude} の減少です。負の変更前の値を基準にすると {percentage}% です。",
  "percentage-change.visual.same": "変化はありません。2つの値は等しいです。",
  "percentage-change.visual.summary":
    "変更前の値 {oldValue} と変更後の値 {newValue} を比較しています。差は {delta}、変化率は {percentage}% です。",
} satisfies Record<keyof typeof en, string>;
