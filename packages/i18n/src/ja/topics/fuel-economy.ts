import type { messages as en } from "../../topics/fuel-economy";

export const messages = {
  "fuel-economy.operation.litres-per-100km": "100 km当たりの燃料（L/100 km）",
  "fuel-economy.operation.kilometres-per-litre": "燃費（km/L）",
  "fuel-economy.field.distance": "走行距離",
  "fuel-economy.field.fuel": "使った燃料",
  "fuel-economy.unit.km": "キロメートル（km）",
  "fuel-economy.unit.litres": "リットル（L）",
  "fuel-economy.unit.litres-per-100km": "L/100 km",
  "fuel-economy.unit.kilometres-per-litre": "km/L",
  "fuel-economy.working.litres-per-100km":
    "{fuel} L ÷ {distance} km × 100 = {answer} L/100 km",
  "fuel-economy.working.kilometres-per-litre":
    "{distance} km ÷ {fuel} L = {answer} km/L",
  "fuel-economy.result": "結果",
  "fuel-economy.error.invalid-field": "すべての欄に数値を入力してください。",
  "fuel-economy.error.invalid-domain":
    "走行距離と燃料は、どちらも0より大きい値にしてください。",
  "fuel-economy.error.output-overflow": "結果が対応範囲を超えています。",
  "fuel-economy.visual.caption": "同じ走行を2つの指標で表示",
  "fuel-economy.visual.consumption": "100 km当たりの燃料",
  "fuel-economy.visual.efficiency": "1 L当たりの距離",
  "fuel-economy.visual.same": "=",
  "fuel-economy.visual.summary":
    "この走行では100 km当たり{consumption} Lの燃料を使いました。{efficiency} km/Lと同じ意味です。",
  "fuel-economy.visual.description":
    "同じ走行を、距離当たりの燃料と燃料当たりの距離で表します。一方は100を他方で割った値です。",
  "fuel-economy.visual.alternative":
    "同じ走行をL/100 kmとkm/Lの2つの数値で示します。正確な数値は答えと計算手順に示しています。",
  "lesson.fuel-economy.formula.litres-per-100km": "C = 100 × F ÷ D",
  "lesson.fuel-economy.formula.kilometres-per-litre": "E = D ÷ F",
  "lesson.fuel-economy.variable.consumption": "燃料消費量（L/100 km）",
  "lesson.fuel-economy.variable.efficiency": "燃費（km/L）",
  "lesson.fuel-economy.variable.fuel": "使った燃料（L）",
  "lesson.fuel-economy.variable.distance": "走行距離（km）",
  "lesson.fuel-economy.intro.title": "燃費の2つの表し方",
  "lesson.fuel-economy.intro.body":
    "燃費は、一定の距離を走るのに使う燃料でも、一定の燃料で走れる距離でも表せます。日本では1 L当たりの距離（km/L）が一般的で、燃費が良いほど大きくなります。欧州などで使われるL/100 kmは、燃費が良いほど小さくなります。",
  "lesson.fuel-economy.meaning.title": "実際の走行で測る",
  "lesson.fuel-economy.meaning.body":
    "満タンにして走り、もう一度満タンにします。2回目に入れた量が、トリップメーターの距離を走るのに使った燃料です（満タン法）。両方を入力し、km/L（大きいほど良い）かL/100 km（小さいほど良い）を選びます。",
  "lesson.fuel-economy.example.0": "40 Lで500 km走行",
  "lesson.fuel-economy.example.1": "1 L当たりの走行距離",
  "lesson.fuel-economy.example.2": "燃料消費が少ない走行",
  "lesson.fuel-economy.mistakes.title": "よくある間違い",
  "lesson.fuel-economy.mistakes.body":
    "燃料を使い切った場合を除き、タンク容量を入力しないでください。比べるときは、できるだけ同じ経路と条件にします。L/100 kmは大きいほど燃料を多く使い、km/Lは大きいほど燃料が少なくて済みます。マイルとガロンには対応していません。",
  "lesson.fuel-economy.limits.title": "前提と制限",
  "lesson.fuel-economy.limits.body":
    "測定した1回の走行の平均であり、将来の予測やカタログ燃費（WLTCモードなど）ではありません。走行距離と燃料は0より大きい値が必要です。電力消費、燃料価格、排出量は含みません。答えの正確さは測定の精度によります。内部では50桁で計算し、表示するときだけ小数第2位に丸めます。",
  "lesson.fuel-economy.sources.title": "出典",
  "lesson.fuel-economy.sources.body":
    "カナダ天然資源省、燃料消費率の見方：https://natural-resources.canada.ca/energy-efficiency/transportation-alternative-fuels/personal-vehicles/buying-energy-efficient-vehicle/understanding-fuel-consumption-ratings",
  "lesson.fuel-economy.faq.q": "2つの数値が逆の動きをするのはなぜですか？",
  "lesson.fuel-economy.faq.a":
    "互いに逆数の関係にあるためです（L/100 km = 100 ÷ km/L）。燃費が良くなると、前者は小さく、後者は大きくなります。",
} satisfies Record<keyof typeof en, string>;
