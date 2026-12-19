import type { messages as en } from "../../topics/tdee";
export const messages = {
  "tdee.operation.daily-energy": "1日のエネルギー量",
  "tdee.field.resting": "安静時エネルギー",
  "tdee.field.factor": "1日全体の係数",
  "tdee.field.age": "年齢",
  "tdee.unit.kcal": "キロカロリー毎日（kcal/日）",
  "tdee.unit.years": "年（歳）",
  "tdee.answer.unit": "kcal/日",
  "tdee.working.summary":
    "安静時エネルギー{resting} kcal/日 × 1日全体の係数{factor} = {answer} kcal/日。成人の年齢条件：{age}。カロリー制限分や運動分は推定・加算しません。",
  "tdee.visual.description":
    "棒グラフは1日の条件値をkcal/日で示します。入力した安静時エネルギーに、1日全体の係数によって加わる分を足した値です。係数は明示的に設定する条件です。",
  "tdee.visual.alternative":
    "正確な数値と単位は表示テキストに記載しています。予測値や条件を変えた場合の値は、医療上の測定値や処方ではありません。",
  "tdee.visual.caption": "安静時エネルギーと係数による加算分",
  "tdee.visual.summary":
    "合計{answer} kcal/日：安静時エネルギー{resting} kcal/日に、係数{factor}による加算分{extra} kcal/日を足しています。",
  "tdee.visual.total": "1日の条件値",
  "tdee.visual.resting": "安静時エネルギー",
  "tdee.visual.extra": "係数による加算分",
  "tdee.error.invalid-field": "指定された単位で有効な数値を入力してください。",
  "tdee.error.out-of-range":
    "説明に記載された入力範囲内の値を使用してください。",
  "tdee.error.output-overflow":
    "結果が対応する数値または金額の範囲を超えています。",
  "lesson.tdee.intro.title": "1日のエネルギー消費量の条件計算",
  "lesson.tdee.intro.body":
    "1日のエネルギー消費量には安静時代謝以外の要素も含まれます。この計算では入力した安静時の推定値に、選択した係数を掛けます。減量目標や推奨食事量は提示しません。",
  "lesson.tdee.method.title": "計算内容を選び、値を入力",
  "lesson.tdee.method.body":
    "安静時エネルギーの推定値または測定値と、1日全体に対する乗数を入力します。この係数には1日の活動やその他の消費量をあらかじめ含めてください。運動分を自動で加算することはありません。",
  "lesson.tdee.formula":
    "1日の kcal/日 = R × f（Rは安静時エネルギー kcal/日、fは1日全体の係数）",
  "lesson.tdee.mistakes.title": "よくある間違い",
  "lesson.tdee.mistakes.body":
    "運動を含む係数を使った後に運動分を加えると、活動量を二重に数えることがあります。活動の説明ラベルだけで個人の正確な係数が決まるわけではありません。",
  "lesson.tdee.limits.title": "前提と制限",
  "lesson.tdee.limits.body":
    "成人の年齢20～120歳、安静時エネルギー400～5000 kcal/日、係数1～2.5を対象とします。係数は利用者が設定する条件であり、校正済みの測定値ではありません。子ども、妊娠中・授乳中の方、臨床栄養、カロリー制限の自動計算には対応しません。教育目的の情報であり、医療上の助言、診断、個別の栄養計画ではありません。",
  "lesson.tdee.faq.q": "係数はどのように選びますか？",
  "lesson.tdee.faq.a":
    "計算機が係数を選ぶことはありません。係数は明示的に設定する条件です。個別の推定には、専門家による評価や一定期間の測定が必要な場合があります。",
  "lesson.tdee.sources.title": "計算方法と参考資料",
  "lesson.tdee.sources.body":
    "FAO/WHO/UNU『Human energy requirements』では、1日のエネルギー消費量を基礎代謝量の倍数として説明しています：https://www.fao.org/4/y5686e/y5686e04.htm 。この計算機は入力された安静時推定値に係数を算術的に掛けるもので、予測された安静時代謝率を実測基礎代謝率と同一視しません。",
  "lesson.tdee.example.1": "1600 kcalに係数1.5を適用",
  "lesson.tdee.example.2": "安静時のみの基準値",
  "lesson.tdee.example.3": "1800 kcalに係数2を適用",
} satisfies Record<keyof typeof en, string>;
