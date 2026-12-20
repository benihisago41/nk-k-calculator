import type { messages as en } from "../../topics/lumber";

export const messages = {
  "lumber.operation.board-feet": "ボードフィート",
  "lumber.operation.cubic-metres": "立方メートル（m³）",
  "lumber.field.thickness": "厚さ",
  "lumber.field.width": "幅",
  "lumber.field.length": "長さ",
  "lumber.field.quantity": "本数",
  "lumber.unit.in": "インチ（in）",
  "lumber.unit.ft": "フィート（ft）",
  "lumber.unit.mm": "ミリメートル（mm）",
  "lumber.unit.m": "メートル（m）",
  "lumber.answer.board-feet": "ボードフィート",
  "lumber.answer.cubic-metres": "m³",
  "lumber.working.summary":
    "厚さ {thickness} in × 幅 {width} in × 長さ {length} ft ÷ 12 = 1本あたり {perBoard} ボードフィート。× {quantity} 本 = {answer} ボードフィート。",
  "lumber.working.cubic-metres":
    "厚さ {thickness} mm × 幅 {width} mm × 長さ {length} m ÷ 1,000,000 = 1本あたり {perBoard} m³。× {quantity} 本 = {answer} m³。",
  "lumber.visual.caption": "1本の材と全体の材積",
  "lumber.visual.inches": "{value} in",
  "lumber.visual.feet": "{value} ft",
  "lumber.visual.millimetres": "{value} mm",
  "lumber.visual.metres": "{value} m",
  "lumber.visual.thickness": "厚さ {value}",
  "lumber.visual.width": "幅 {value}",
  "lumber.visual.length": "長さ {value}",
  "lumber.visual.per-board": "1本あたり",
  "lumber.visual.boards": "本数",
  "lumber.visual.total": "合計",
  "lumber.visual.summary":
    "厚さ {thickness}、幅 {width}、長さ {length} の材1本は {perBoard} です。{quantity} 本では合計 {answer} です。",
  "lumber.visual.description":
    "寸法の文字を読みやすくするため、図では材の厚さと幅を拡大しています。",
  "lumber.visual.alternative":
    "厚さ、幅、長さ、1本あたりの材積、本数、合計を図中に数値で示しています。",
  "lumber.error.invalid-field":
    "正の数を入力してください。寸法は0より大きい必要があります。",
  "lumber.error.out-of-range":
    "寸法は1,000,000以下、本数は1～10,000本で入力してください。",
  "lumber.error.output-overflow": "結果が大きすぎて表示できません。",
  "lesson.lumber.intro.title": "木材の材積",
  "lesson.lumber.intro.body":
    "木材は体積（材積）で取引されることが多く、日本では立方メートル（m³）を使います。輸入材では、厚さ1インチ、幅12インチ、長さ1フィートを1とするボードフィートも使います。どちらも、本数や強度を示す単位ではありません。",
  "lesson.lumber.method.title": "実寸を測って入力する",
  "lesson.lumber.method.body":
    "立方メートルで求めるときは、厚さと幅をミリメートル、長さをメートルで入力します。ボードフィートで求めるときは、厚さと幅をインチ、長さをフィートで入力します。本数は整数で指定します。仕入先が呼称寸法や仕上げ前の寸法で材積を計算する場合は、寸法の扱いを確認してください。",
  "lesson.lumber.formula": "B = T × W × L × n ÷ 12",
  "lesson.lumber.formula.metric": "V = T × W × L × n ÷ 1,000,000",
  "lesson.lumber.variable.board-feet": "材積（ボードフィート）",
  "lesson.lumber.variable.cubic-metres": "材積（m³）",
  "lesson.lumber.mistakes.title": "よくある間違い",
  "lesson.lumber.mistakes.body":
    "長さをミリメートルのまま入力すると、材積が1,000倍になります。3,000 mmの材は3 mと入力してください。また、2×4材の実寸は2インチ×4インチではありません。呼称寸法で計算すると、材積が大きめに出ます。",
  "lesson.lumber.limits.title": "前提と適用範囲",
  "lesson.lumber.limits.body":
    "寸法は正の数で1,000,000以下、本数は1～10,000の整数です。材積を購入単位に丸めません。樹種、等級、含水率、強度、ロス分、丸太の材積は対象外です。材料の概算に限ります。注文前に、寸法、製品の説明、現場の条件を確認してください。",
  "lesson.lumber.faq.q": "1ボードフィートは1平方フィートですか？",
  "lesson.lumber.faq.a":
    "いいえ。ボードフィートは144立方インチの体積です。平方フィートは面積の単位で、体積にするには厚さが必要です。",
  "lesson.lumber.sources.title": "計算方法と参考情報",
  "lesson.lumber.sources.body":
    "厚さと幅（mm）に長さ（m）を掛け、1,000,000で割ると立方メートルになります。厚さと幅（インチ）に長さ（フィート）を掛け、12で割ると、144立方インチを1とするボードフィートになります。呼称寸法と実寸の差は、仕入先や樹種によって異なります。",
  "lesson.lumber.example.1": "1 in × 12 in、長さ8 ftの材1本",
  "lesson.lumber.example.2": "実寸の2×4材を4本",
  "lesson.lumber.example.3": "2 in × 6 in、長さ10 ftの材2本",
  "lesson.lumber.example.4": "105 mm角、長さ3 mの柱20本",
} satisfies Record<keyof typeof en, string>;
