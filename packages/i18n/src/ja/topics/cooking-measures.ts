import type { messages as en } from "../../topics/cooking-measures";

export const messages = {
  "cooking-measures.operation.convert": "調理用の計量単位を換算",
  "cooking-measures.field.value": "数値",
  "cooking-measures.field.source": "換算元",
  "cooking-measures.field.target": "換算先",
  "cooking-measures.working.convert": "{value} {source} = {answer} {target}",
  "cooking-measures.unit.ml": "ミリリットル（mL・cc）",
  "cooking-measures.unit.l": "リットル（L）",
  "cooking-measures.unit.us-fluid-ounce": "米液量オンス（fl oz）",
  "cooking-measures.unit.us-cup": "米カップ（約237 mL）",
  "cooking-measures.unit.us-pint": "米パイント",
  "cooking-measures.unit.us-quart": "米クォート",
  "cooking-measures.unit.us-gallon": "米ガロン",
  "cooking-measures.unit.imperial-fluid-ounce": "英液量オンス",
  "cooking-measures.unit.imperial-pint": "英パイント",
  "cooking-measures.unit.imperial-gallon": "英ガロン",
  "cooking-measures.unit.metric-cup": "メートル法カップ（250 mL）",
  "cooking-measures.unit.japanese-cup": "計量カップ（200 mL）",
  "cooking-measures.unit.japanese-go": "合（米用カップ・180 mL）",
  "cooking-measures.unit.metric-teaspoon": "小さじ（5 mL）",
  "cooking-measures.unit.metric-tablespoon": "大さじ（15 mL）",
  "cooking-measures.unit.australian-tablespoon":
    "オーストラリアの大さじ（20 mL）",
  "cooking-measures.symbol.ml": "mL",
  "cooking-measures.symbol.l": "L",
  "cooking-measures.symbol.us-fluid-ounce": "米fl oz",
  "cooking-measures.symbol.us-cup": "米カップ",
  "cooking-measures.symbol.us-pint": "米パイント",
  "cooking-measures.symbol.us-quart": "米クォート",
  "cooking-measures.symbol.us-gallon": "米ガロン",
  "cooking-measures.symbol.imperial-fluid-ounce": "英fl oz",
  "cooking-measures.symbol.imperial-pint": "英パイント",
  "cooking-measures.symbol.imperial-gallon": "英ガロン",
  "cooking-measures.symbol.metric-cup": "メートル法カップ",
  "cooking-measures.symbol.japanese-cup": "カップ",
  "cooking-measures.symbol.japanese-go": "合",
  "cooking-measures.symbol.metric-teaspoon": "小さじ",
  "cooking-measures.symbol.metric-tablespoon": "大さじ",
  "cooking-measures.symbol.australian-tablespoon": "豪大さじ",
  "cooking-measures.visual.caption": "同じ体積を2つの目盛りで比べる",
  "cooking-measures.visual.summary":
    "2本の目盛りを並べています。上の目盛りの {value} {source} は、下の目盛りの {answer} {target} と同じ位置です。",
  "cooking-measures.visual.factor": "1 {source} = {factor} {target}",
  "cooking-measures.visual.description":
    "印は、入力した体積を換算元の単位の目盛り上に示します。下の目盛りは換算先の単位なので、印の真下の値が答えです。",
  "cooking-measures.visual.alternative":
    "2つの値と単位は、答えと計算過程にも表示されます。",
  "cooking-measures.error.invalid-field":
    "12 や 0.5 のような数値を入力し、両方の単位を選んでください。",
  "cooking-measures.error.incompatible-units":
    "体積の単位を2つ選んでください。",
  "cooking-measures.error.below-absolute-zero":
    "絶対零度（0 K、−273.15 °C、−459.67 °F）を下回っています。",
  "cooking-measures.error.output-overflow":
    "結果が大きすぎるか小さすぎるため、表示できません。",
  "cooking-measures.intro.title": "カップ、大さじ・小さじ、ミリリットル",
  "cooking-measures.intro.body":
    "レシピの分量を、日本の計量カップ・大さじ・小さじ・合と、海外のカップやパイントなどの間で換算します。「カップ」は国によって大きさが違います。日本の計量カップは200 mLですが、米国のカップは約237 mL、オーストラリアなどのメートル法カップは250 mLです。",
  "cooking-measures.formula": "y = x × k",
  "cooking-measures.variable.x": "換算元の単位での値",
  "cooking-measures.variable.k": "換算係数：換算元1単位のmL ÷ 換算先1単位のmL",
  "cooking-measures.variable.y": "換算先の単位での値",
  "cooking-measures.limits.title": "定義と制限",
  "cooking-measures.limits.body":
    "日本の計量カップは200 mL、米用カップの1合は180 mL、小さじは5 mL、大さじは15 mLとして計算します。米カップは236.5882365 mL、メートル法カップは250 mL、オーストラリアの大さじは20 mLです。英パイント（568.26 mL）は米パイント（473.18 mL）より大きい単位です。答えは有効数字6桁で表示します。",
  "cooking-measures.mistakes.title": "よくある間違い",
  "cooking-measures.mistakes.body":
    "ここで扱うのは体積で、重さではありません。小麦粉1カップと砂糖1カップは重さが違うため、重さが必要なときはカップ・グラム換算を使ってください。米を量る1合カップ（180 mL）と、料理用の計量カップ（200 mL）も取り違えやすいので注意しましょう。",
  "cooking-measures.faq.q": "1カップは何ミリリットルですか？",
  "cooking-measures.faq.body":
    "日本のレシピでは200 mLです。海外のレシピでは、米国なら約236.6 mL、メートル法カップの国なら250 mLが目安です。大さじ1は15 mLで、小さじ3杯分です。",
  "cooking-measures.sources.title": "参考資料",
  "cooking-measures.sources.body":
    "日本の計量カップ・計量スプーンの容量は、女子栄養大学の資料を参照しています：https://www.eiyo.ac.jp/resources/ajinomonosashi.pdf 。海外の単位の換算係数は、米国国立標準技術研究所（NIST）のSP 811によります：https://www.nist.gov/pml/special-publication-811 。海外のレシピでは、どの国のカップかを確認してください。",
  "cooking-measures.example.0": "計量カップ1杯をミリリットルに換算",
  "cooking-measures.example.1": "米2合をミリリットルに換算",
  "cooking-measures.example.2": "米国レシピの1カップをミリリットルに換算",
} satisfies Record<keyof typeof en, string>;
