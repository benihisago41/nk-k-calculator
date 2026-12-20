import type { messages as en } from "../../topics/cup-gram-conversion";

export const messages = {
  "cup-gram-conversion.field.cups": "カップ数",
  "cup-gram-conversion.field.grams": "重さ",
  "cup-gram-conversion.field.gramsPerCup": "1カップの重さ",
  "cup-gram-conversion.unit.cup": "計量カップ（カップ）",
  "cup-gram-conversion.unit.gram": "グラム（g）",
  "cup-gram-conversion.unit.grams-per-cup":
    "1カップあたりのグラム数（g/カップ）",
  "cup-gram-conversion.answer.gram": "g",
  "cup-gram-conversion.answer.cups": "カップ",
  "cup-gram-conversion.answer.cup": "カップ",
  "cup-gram-conversion.answer.grams-per-cup": "g/カップ",
  "cup-gram-conversion.variable.grams": "重さ",
  "cup-gram-conversion.variable.cups": "カップで表した体積",
  "cup-gram-conversion.variable.half": "半カップの重さ",
  "cup-gram-conversion.operation.cups-to-grams": "カップをグラムに換算",
  "cup-gram-conversion.working.cups-to-grams":
    "m = c × k = {cups} × {gramsPerCup} g = {answer} g",
  "cup-gram-conversion.formula.cups-to-grams": "m = c × k",
  "cup-gram-conversion.example.cups-to-grams": "1カップ110 gの小麦粉を2カップ",
  "cup-gram-conversion.operation.grams-to-cups": "グラムをカップに換算",
  "cup-gram-conversion.working.grams-to-cups":
    "c = m ÷ k = {grams} g ÷ {gramsPerCup} g = {answer} カップ",
  "cup-gram-conversion.formula.grams-to-cups": "c = m ÷ k",
  "cup-gram-conversion.example.grams-to-cups": "1カップ110 gの小麦粉を220 g",
  "cup-gram-conversion.operation.half-cup-grams": "半カップの重さ",
  "cup-gram-conversion.working.half-cup-grams":
    "h = k ÷ 2 = {gramsPerCup} g ÷ 2 = {answer} g",
  "cup-gram-conversion.formula.half-cup-grams": "h = k ÷ 2",
  "cup-gram-conversion.example.half-cup-grams":
    "1カップ110 gの小麦粉を半カップ",
  "cup-gram-conversion.error.invalid-field":
    "2 や 110 のような数値を入力してください。",
  "cup-gram-conversion.error.nonpositive-dimension":
    "1カップの重さは0より大きくしてください。分量に負の値は使えません。",
  "cup-gram-conversion.error.output-overflow": "答えが対応範囲を超えています。",
  "cup-gram-conversion.visual.caption":
    "同じ分量をカップとグラムの目盛りで比べる",
  "cup-gram-conversion.visual.summary":
    "1カップが {gramsPerCup} g のとき、{cups} カップは {grams} g と同じ位置です。",
  "cup-gram-conversion.visual.description":
    "2本の目盛りを同じ位置にそろえ、上にカップ、下にグラムを示します。上の1カップごとの目盛りが下の「1カップの重さ」と重なるため、印の位置で同じ分量を両方の単位で読み取れます。",
  "cup-gram-conversion.visual.alternative":
    "図のカップ数、グラム数、1カップの重さは、答えと計算過程に書かれた数値と同じです。",
  "cup-gram-conversion.intro.title": "カップは体積、グラムは重さ",
  "cup-gram-conversion.intro.body":
    "小麦粉1カップと砂糖1カップは、かさは同じでも重さが違います。換算には、使う材料の1カップの重さが必要です。レシピと同じ量り方で調べた重さを一度入力すれば、どちらの向きにも換算できます。",
  "cup-gram-conversion.mistakes.title": "よくある間違い",
  "cup-gram-conversion.mistakes.body":
    "すべての材料に同じ重さを使わないでください。小麦粉は、袋から押し込むようにすくうと詰まって重くなります。また、カップの大きさは国によって違い、日本の計量カップは200 mL、米国は約237 mL、メートル法カップは250 mLです。海外のレシピでは、その国のカップに合わせた重さを入力してください。",
  "cup-gram-conversion.limits.title": "前提と制限",
  "cup-gram-conversion.limits.body":
    "1カップの重さは0より大きい値、カップ数とグラム数は0以上を入力します。結果は入力した1カップの重さに比例するため、正確さもその数値しだいです。この計算機は材料ごとの重さの表を持たず、推測もしません。",
  "cup-gram-conversion.faq.q": "小麦粉1カップは何グラムですか？",
  "cup-gram-conversion.faq.a":
    "日本の計量カップ（200 mL）では、薄力粉は約110 g、上白糖は約130 g、水は200 gが目安です。資料や量り方によって差があるため、正確に量りたいときは、使う材料の1カップを実際にはかりで量ってください。",
  "cup-gram-conversion.sources.title": "参考資料",
  "cup-gram-conversion.sources.body":
    "日本の計量カップの容量は、女子栄養大学の資料を参照しています：https://www.eiyo.ac.jp/resources/ajinomonosashi.pdf 。薄力粉と上白糖の1カップの重さは、シマヤの計量の目安によります：https://www.shimaya.co.jp/recipe/meyasu.html 。いずれも目安で、製品や量り方によって変わります。",
} satisfies Record<keyof typeof en, string>;
