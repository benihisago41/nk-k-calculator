import type { messages as en } from "../../topics/earthwork-volume";

export const messages = {
  "earthwork-volume.operation.average-end-area": "断面から土量（平均断面法）",
  "earthwork-volume.operation.loose-volume": "ほぐした土量",
  "earthwork-volume.operation.compacted-volume": "締固め後の土量",
  "earthwork-volume.operation.bank-for-fill": "盛土に必要な地山土量",
  "earthwork-volume.field.area1": "断面積 1",
  "earthwork-volume.field.area2": "断面積 2",
  "earthwork-volume.field.distance": "断面間の距離",
  "earthwork-volume.field.bank": "地山の土量",
  "earthwork-volume.field.fill": "盛土量（締固め後）",
  "earthwork-volume.field.looseFactor": "土量変化率 L",
  "earthwork-volume.field.compactFactor": "土量変化率 C",
  "earthwork-volume.unit.m": "メートル（m）",
  "earthwork-volume.unit.m2": "平方メートル（m²）",
  "earthwork-volume.unit.m3": "立方メートル（m³）",
  "earthwork-volume.answer.unit": "m³",
  "earthwork-volume.working.average-end-area":
    "（{area1} m² + {area2} m²）÷ 2 = 平均断面積 {mean} m²。{mean} m² × {distance} m = {answer} m³。",
  "earthwork-volume.working.loose-volume":
    "地山の土量 {bank} m³ × L {looseFactor} = {answer} m³。",
  "earthwork-volume.working.compacted-volume":
    "地山の土量 {bank} m³ × C {compactFactor} = {answer} m³。",
  "earthwork-volume.working.bank-for-fill":
    "盛土量 {fill} m³ ÷ C {compactFactor} = {answer} m³。",
  "earthwork-volume.visual.caption.sections": "2つの断面積と平均断面積",
  "earthwork-volume.visual.caption.soil-states": "同じ土の状態による体積の違い",
  "earthwork-volume.visual.area1": "断面 1",
  "earthwork-volume.visual.area2": "断面 2",
  "earthwork-volume.visual.mean": "平均断面積",
  "earthwork-volume.visual.bank": "地山の土量（掘る前）",
  "earthwork-volume.visual.loose": "ほぐした土量（運ぶ量）",
  "earthwork-volume.visual.compacted": "締固め後の土量（盛土）",
  "earthwork-volume.visual.square": "{value} m²",
  "earthwork-volume.visual.cubic": "{value} m³",
  "earthwork-volume.visual.item": "{label} {value}",
  "earthwork-volume.visual.summary": "{items}。答えは {answer} m³ です。",
  "earthwork-volume.visual.description":
    "2つの断面積と平均断面積、または、状態が変わる前と後の同じ土の体積を棒で比べます。",
  "earthwork-volume.visual.alternative":
    "図に出てくる面積と体積は、すべて棒の横に数値で示しています。",
  "earthwork-volume.error.invalid-field": "数値を入力してください。",
  "earthwork-volume.error.out-of-range":
    "0～1,000,000,000の値を入力してください。",
  "earthwork-volume.error.factor-range":
    "土量変化率は、1.2や0.9のように0.1～10の値で入力してください。",
  "earthwork-volume.error.output-overflow": "結果が大きすぎて表示できません。",
  "lesson.earthwork-volume.intro.title": "土は状態によって体積が変わる",
  "lesson.earthwork-volume.intro.body":
    "同じ土でも、地山のとき、掘ってほぐしたとき、締め固めたときで体積が変わります。基準にするのは地山の土量です。土量変化率Lは「ほぐした土量 ÷ 地山の土量」、Cは「締固め後の土量 ÷ 地山の土量」です。",
  "lesson.earthwork-volume.method.title": "求めたい土量を選ぶ",
  "lesson.earthwork-volume.method.body":
    "切土や盛土の量を2つの横断面から求めるときは「断面から土量」を選びます。運搬の計画には「ほぐした土量」、掘った土でどれだけ盛れるかは「締固め後の土量」、盛土をつくるのにどれだけ掘るかは「盛土に必要な地山土量」を使います。",
  "lesson.earthwork-volume.formula.area": "V = (A₁ + A₂) ÷ 2 × d",
  "lesson.earthwork-volume.formula.loose": "Vₗ = V × L",
  "lesson.earthwork-volume.formula.compacted": "Vc = V × C、V = Vc ÷ C",
  "lesson.earthwork-volume.variable.volume": "断面間の土量",
  "lesson.earthwork-volume.factors.title": "土量変化率の標準値",
  "lesson.earthwork-volume.factors.body":
    "林野庁の標準歩掛では、次の値を標準としています。礫質土：L 1.20、C 0.90。砂質土及び砂：L 1.20、C 0.90。粘性土：L 1.25、C 0.90。岩塊・玉石、軟岩（Ⅰ）A：L 1.20、C 1.00。軟岩（Ⅰ）B：L 1.30、C 1.15。軟岩（Ⅱ）：L 1.50、C 1.20。中硬岩：L 1.60、C 1.25。硬岩（Ⅰ）（Ⅱ）：L 1.65、C 1.40。発注者の基準や設計図書に値があるときは、そちらを使ってください。",
  "lesson.earthwork-volume.mistakes.title": "よくある間違い",
  "lesson.earthwork-volume.mistakes.body":
    "LもCも、基準は地山の土量です。締固め後の土量をほぐした土量に直すときは、LではなくL ÷ Cを掛けます。岩は、締め固めてもすき間が残るため、Cが1を超えることがあります。",
  "lesson.earthwork-volume.limits.title": "前提と適用範囲",
  "lesson.earthwork-volume.limits.body":
    "平均断面法は、断面の間で地形が一様に変わると仮定します。地形が急に変わる場所では、断面の間隔を短くしてください。数量の丸め方、沈下、ロス、ダンプトラックの積載量は含みません。概算用です。実際の数量は、発注者の数量算出要領と設計図書に従ってください。",
  "lesson.earthwork-volume.faq.q":
    "断面が3つ以上あるときは、どう計算しますか？",
  "lesson.earthwork-volume.faq.a":
    "隣り合う断面ごとに土量を計算して、合計します。ある区間の断面2が、次の区間の断面1になります。",
  "lesson.earthwork-volume.sources.title": "計算方法と参考資料",
  "lesson.earthwork-volume.sources.body":
    "平均断面法は、国土交通省「令和7年度 土木工事数量算出要領」：https://www.nilim.go.jp/lab/pbg/theme/theme2/sr/yoryo0704/ss-a-0704.pdf 。土量変化率は、林野庁の標準歩掛「1-1-2 土量変化率」：https://www.rinya.maff.go.jp/j/sekou/gijutu/attach/pdf/bugakarisankou-58.pdf 。上の例は、式を確かめるための独立した検証例です。",
  "lesson.earthwork-volume.example.1": "20 m離れた2つの断面",
  "lesson.earthwork-volume.example.2": "地山250 m³の粘性土を運ぶ",
  "lesson.earthwork-volume.example.3": "地山250 m³の砂質土を締め固める",
  "lesson.earthwork-volume.example.4": "450 m³の盛土に必要な地山土量",
} satisfies Record<keyof typeof en, string>;
