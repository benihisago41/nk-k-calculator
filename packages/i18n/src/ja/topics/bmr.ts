import type { messages as en } from "../../topics/bmr";
export const messages = {
  "bmr.operation.male-equation": "男性向けの式",
  "bmr.operation.female-equation": "女性向けの式",
  "bmr.field.weight": "体重",
  "bmr.field.height": "身長",
  "bmr.field.age": "年齢",
  "bmr.unit.kg": "キログラム（kg）",
  "bmr.unit.cm": "センチメートル（cm）",
  "bmr.unit.years": "年（歳）",
  "bmr.answer.unit": "kcal/日",
  "bmr.working.summary":
    "{question}：10 × {weight} + 6.25 × {height} − 5 × {age} = {reference}。公表された定数（男性は+5、女性は−161）を加えると、{answer} kcal/日です。",
  "bmr.visual.description":
    "各棒は選択した式の項をkcal/日で示します。体重と身長の項は値を増やし、年齢の項は減らし、公表された定数が合計を調整します。各項の合計が安静時の推定値になります。",
  "bmr.visual.alternative":
    "正確な数値と単位は表示テキストに記載しています。予測値や条件を変えた場合の値は、医療上の測定値や処方ではありません。",
  "bmr.visual.caption": "各項から安静時の推定値を計算",
  "bmr.visual.summary":
    "体重の項が{weight}を加え、身長の項が{height}を加え、年齢の項が{age}を差し引きます。定数{constant}を加えた安静時の推定値は{answer} kcal/日です。",
  "bmr.visual.weight": "10 × 体重",
  "bmr.visual.height": "6.25 × 身長",
  "bmr.visual.age": "−5 × 年齢",
  "bmr.visual.constant": "式の定数",
  "bmr.visual.total": "安静時の推定値",
  "bmr.error.invalid-field":
    "指定されたメートル法の単位で有効な数値を入力してください。",
  "bmr.error.out-of-range":
    "説明に記載された入力範囲内の値を使用してください。",
  "bmr.error.output-overflow":
    "結果が対応する数値または金額の範囲を超えています。",
  "lesson.bmr.intro.title": "安静時エネルギーの推定",
  "lesson.bmr.intro.body":
    "この計算機はミフリン・セントジョール式を簡略化して使用します。BMRとして検索されることもありますが、出力は安静時エネルギー消費量の推定値であり、基礎代謝量の実測値や1日の食事目標ではありません。",
  "lesson.bmr.method.title": "計算内容を選び、値を入力",
  "lesson.bmr.method.body":
    "公表された性別別係数を選び、成人の測定値と年齢を入力します。原著研究では男性群と女性群を対象としており、この選択は性自認ではなく式の係数を表します。",
  "lesson.bmr.formula":
    "安静時 kcal/日 = 10w + 6.25h − 5A + s（wはkg、hはcm、Aは歳、sは男性+5または女性−161）",
  "lesson.bmr.mistakes.title": "よくある間違い",
  "lesson.bmr.mistakes.body":
    "安静時エネルギーは1日の消費量を構成する要素の一つです。結果を食事量として扱ったり、自動的に食事制限分を差し引いたりしないでください。",
  "lesson.bmr.limits.title": "前提と制限",
  "lesson.bmr.limits.body":
    "対象範囲は成人の年齢20～78歳、体重20～350kg、身長100～250cmで、モデル上の結果が正の値となる場合です。入力範囲は精度を保証しません。子ども、妊娠中・授乳中の方、急性疾患のある方、治療計画には使用しないでください。体組成や個人の代謝には差があります。教育目的の情報であり、医療上の助言、診断、個別の栄養計画ではありません。",
  "lesson.bmr.faq.q": "検査室で測定した代謝量ですか？",
  "lesson.bmr.faq.a":
    "いいえ。測定値と選択した公表係数から算出する予測値です。検査室で安静時エネルギーを測定すると異なる結果になる場合があります。",
  "lesson.bmr.sources.title": "計算方法と参考資料",
  "lesson.bmr.sources.body":
    "Mifflin MDほか、1990年『健康な人の安静時エネルギー消費量を予測する新しい式』：https://pubmed.ncbi.nlm.nih.gov/2305711/ 。簡略化した性別別の式は論文抄録から再掲しています。研究対象は19～78歳の成人です。",
  "lesson.bmr.example.1": "体重70 kgで男性係数を使用",
  "lesson.bmr.example.2": "同じ測定値で女性係数を使用",
  "lesson.bmr.example.3": "別の成人男性の条件例",
} satisfies Record<keyof typeof en, string>;
