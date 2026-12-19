import type { messages as en } from "../../topics/gpa";

export const messages = {
  "gpa.operation.gpa-average": "学期のGPA",
  "gpa.operation.gpa-combined": "2つの学期を通算",
  "gpa.operation.gpa-target": "目標に必要なポイント",
  "gpa.field.qualityPoints": "GP × 単位数の合計",
  "gpa.field.credits": "単位数",
  "gpa.field.previousGpa": "現在のGPA",
  "gpa.field.previousCredits": "これまでの単位数",
  "gpa.field.newGpa": "新しい学期のGPA",
  "gpa.field.newCredits": "新しい学期の単位数",
  "gpa.field.targetGpa": "目標のGPA",
  "gpa.field.totalCredits": "単位数",
  "gpa.unit.qp": "ポイント",
  "gpa.unit.cr": "単位",
  "gpa.answer.gpa": "GPA",
  "gpa.answer.qp": "ポイント",
  "gpa.working.gpa-average":
    "GPA = Q ÷ C = {qualityPoints} ÷ {credits} = {answer}",
  "gpa.working.gpa-combined":
    "GPA = (G₁ × C₁ + G₂ × C₂) ÷ (C₁ + C₂) = ({previousGpa} × {previousCredits} + {newGpa} × {newCredits}) ÷ ({previousCredits} + {newCredits}) = {answer}",
  "gpa.working.gpa-target":
    "Q = G × C = {targetGpa} × {totalCredits} = {answer}ポイント",
  "gpa.formula.gpa-average": "GPA = Q ÷ C",
  "gpa.formula.gpa-combined": "GPA = (G₁ × C₁ + G₂ × C₂) ÷ (C₁ + C₂)",
  "gpa.formula.gpa-target": "Q = G × C",
  "gpa.example.gpa-average": "12単位で42ポイント",
  "gpa.example.gpa-combined": "12単位ずつでGPA 3.0と3.5の学期",
  "gpa.example.gpa-target": "12単位でGPA 4.0を目指す",
  "gpa.visual.caption.gpa-average": "ポイントの合計を単位数で割る",
  "gpa.visual.caption.gpa-combined": "通算GPAは単位数の多い学期に近づく",
  "gpa.visual.caption.gpa-target": "目標のGPAに単位数を掛ける",
  "gpa.visual.summary.gpa-average":
    "{qualityPoints}ポイントを{credits}単位で割ると、GPAは{answer}です。",
  "gpa.visual.summary.gpa-combined":
    "GPA {previousGpa}（{previousCredits}単位）と{newGpa}（{newCredits}単位）を通算すると{answer}です。",
  "gpa.visual.summary.gpa-target":
    "{totalCredits}単位でGPA {targetGpa}にするには、{answer}ポイントが必要です。",
  "gpa.visual.term": "{credits}単位",
  "gpa.visual.previous": "これまで",
  "gpa.visual.new": "新しい学期",
  "gpa.visual.combined": "通算",
  "gpa.visual.qp": "ポイント",
  "gpa.visual.credits": "単位数",
  "gpa.visual.gpa": "GPA",
  "gpa.visual.target": "目標のGPA",
  "gpa.visual.lesson":
    "答えの下に、学期のGPAをポイント ÷ 単位数の式で示します。2つの学期を通算する場合は、各学期と通算GPAを棒で比べます。通算GPAは必ず両者の間にあり、単位数の多い学期に近くなります。",
  "gpa.visual.alternative":
    "同じ数値を答えと計算手順にも示しているため、図を見なくても確認できます。",
  "gpa.error.invalid-field": "数値を入力してください（例：3.5、15）。",
  "gpa.error.invalid-domain":
    "GPAとポイントは0以上、単位数は0より大きい値にしてください。",
  "gpa.error.output-overflow": "答えが対応範囲を超えています。",
  "gpa.intro.title": "GPAの計算方法",
  "gpa.intro.body":
    "GPAは単位数で重み付けした成績の平均です。科目ごとに成績のグレードポイント（GP）と単位数を掛けて合計し、GPAの対象となる単位数で割ります。GPの付け方は大学によって異なるため、所属する大学の基準を使ってください。評語（S・A・B・Cなど）からの自動変換は行いません。",
  "gpa.mistakes.title": "よくある間違い",
  "gpa.mistakes.body":
    "単位数で重み付けせずに、学期ごとのGPAを単純に平均しないでください。15単位の学期は3単位の学期の5倍の重みがあります。合否のみの科目など、GPAの対象外となる科目は大学の規定に合わせて除きます。",
  "gpa.limits.title": "前提と制限",
  "gpa.limits.body":
    "GPとポイントは0以上、単位数は0より大きい値で、小数も使えます。通算する学期は同じGPの基準でなければなりません。再履修による成績の置き換え、対象外科目の除外、成績証明書での端数処理は行いません。",
  "gpa.faq.q": "3つの計算例はどのようにつながっていますか？",
  "gpa.faq.a":
    "12単位で42ポイントなら、GPAは3.5です。12単位ずつの学期がGPA 3.0と3.5なら、単位数が同じなので通算はちょうど中間の3.25です。12単位でGPA 4.0を目指すには48ポイントが必要です。",
  "gpa.sources.title": "出典",
  "gpa.sources.body":
    "加重平均の計算：OpenStax Prealgebra 2e、https://openstax.org/details/books/prealgebra-2e 。GPの値、対象外科目、端数処理、基準値は大学の規定で決まります。この計算はそれらに代わるものではありません。",
} satisfies Record<keyof typeof en, string>;
