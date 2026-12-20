import type { messages as en } from "../../topics/compound-interest";

export const messages = {
  "unit.usd": "円",
  "unit.percent": "パーセント（%）",
  "lesson.compound-interest.unit.periods-per-year": "年あたりの複利計算回数",
  "lesson.compound-interest.unit.years": "年",
  "compound-interest.operation.compound": "複利による増加額を試算する",
  "compound-interest.field.principal": "元金",
  "compound-interest.field.annualRate": "年利",
  "compound-interest.field.years": "期間",
  "compound-interest.field.frequency": "複利の頻度",
  "compound-interest.unit.years": "年数（年）",
  "compound-interest.unit.per-year": "年あたりの回数（回/年）",
  "compound-interest.ui.presets": "よく使われる頻度",
  "compound-interest.frequency.1": "年1回",
  "compound-interest.frequency.2": "年2回",
  "compound-interest.frequency.4": "年4回",
  "compound-interest.frequency.12": "毎月",
  "compound-interest.frequency.365": "毎日",
  "compound-interest.ui.final-balance": "最終残高",
  "compound-interest.ui.total-interest": "利息額",
  "compound-interest.ui.principal": "元金",
  "compound-interest.ui.growth": "増加分",
  "compound-interest.ui.table.heading": "年ごとの推移",
  "compound-interest.ui.table.year": "年",
  "compound-interest.ui.table.balance": "残高",
  "compound-interest.ui.table.interest": "累計利息",
  "compound-interest.working.summary":
    "P = {principal}、r = {annualRate}%、n = {frequency}、t = {years}：A = P × (1 + r ÷ n)^(n × t) = {balance}。利息 = A − P = {interest}。",
  "compound-interest.visual.caption": "最終残高に占める利息",
  "compound-interest.visual.summary":
    "棒グラフは最終残高 {balance} を、元金 {principal} と利息 {interest} に分けて示します。",
  "compound-interest.visual.description":
    "最終残高を元金と利息に分けて表示します。年ごとの残高表は1円単位に丸めて表示します。",
  "compound-interest.visual.alternative":
    "棒グラフは最終残高に占める元金と利息を示します。年ごとの表には各年末の残高を円で表示し、最終行は答えと一致します。",
  "compound-interest.error.invalid-principal": "有効な元金を入力してください。",
  "compound-interest.error.negative-principal":
    "元金に負の値は指定できません。",
  "compound-interest.error.fractional-cent-principal":
    "元金は1円単位の整数で入力してください。",
  "compound-interest.error.principal-out-of-range":
    "元金が対応する金額の範囲を超えています。",
  "compound-interest.error.invalid-rate": "有効な年利を入力してください。",
  "compound-interest.error.rate-out-of-range":
    "年利は0%以上100%以下で指定してください。",
  "compound-interest.error.invalid-years":
    "1年から1000年までの整数を入力してください。",
  "compound-interest.error.invalid-frequency":
    "年あたり1、2、4、12、365回のいずれかを選んでください。",
  "compound-interest.error.output-overflow":
    "試算結果が対応する金額の範囲を超えています。",
  "lesson.compound-interest.intro.title": "複利で残高が増えるしくみ",
  "lesson.compound-interest.intro.body":
    "複利では、各期間の利息をその時点の残高に加えて次の計算を行います。そのため後の期間には、元金だけでなく、それまでに付いた利息にも利息が付きます。この試算は、最初に一度だけ預け入れ、名目年利が一定であると仮定します。追加の預け入れ、手数料、税金、引き出しは計算しません。",
  "lesson.compound-interest.formula.balance": "A = P × (1 + (R/100)/n)^(n × t)",
  "lesson.compound-interest.variable.principal": "開始時の元金",
  "lesson.compound-interest.variable.rate":
    "パーセントで入力した名目年利 R。r = R/100",
  "lesson.compound-interest.variable.frequency": "1年あたりの複利計算回数",
  "lesson.compound-interest.variable.years": "年数（整数）",
  "lesson.compound-interest.variable.balance": "試算した最終残高",
  "lesson.compound-interest.example.annual":
    "100万円を年利10%、年1回の複利で2年間運用",
  "lesson.compound-interest.example.zero-rate":
    "10万円を年利0%、毎月の複利で2年間運用",
  "lesson.compound-interest.example.quarterly":
    "25万円を年利4%、年4回の複利で1年間運用",
  "lesson.compound-interest.method.title": "試算の使い方",
  "lesson.compound-interest.method.body":
    "開始時の元金（円）、名目年利、整数の年数、年あたりの複利計算回数を入力してください。各期間の利率は、年利を選んだ回数で割って求めます。年ごとの残高も最終残高と同じ方法で計算し、表示のために1円単位へ丸めます。",
  "lesson.compound-interest.rounding.title": "試算額と実際の口座の違い",
  "lesson.compound-interest.rounding.body":
    "計算の途中では端数を残し、最後に試算した残高を一度だけ四捨五入して1円単位にします。金融機関の利息計算日、1円未満の端数処理、利率の変更、最低残高の条件は再現していないため、実際の残高とは異なる場合があります。",
  "lesson.compound-interest.assumptions.title": "制限と前提",
  "lesson.compound-interest.assumptions.body":
    "年利は名目利率で、期間中一定です。元金は0円以上の1円単位、期間は1～1000年の整数です。複利の頻度は年1回、年2回、年4回、毎月、毎日（年365回）から選びます。年利の上限は100%です。追加の預け入れ、引き出し、手数料、税金、物価上昇は計算しません。日本では預金の利息や運用益に原則として税金がかかるため、手取りの額はこの結果より少なくなります。",
  "lesson.compound-interest.faq.frequency.q":
    "選べる複利の頻度が限られているのはなぜですか？",
  "lesson.compound-interest.faq.frequency.a":
    "1、2、4、12、365回は、よく使われる区切りです。どれを選んでも、整数の年数の中で計算回数が必ず整数になります。毎日は年365回として扱い、うるう日や金融機関ごとの日数の数え方は考慮しません。",
  "lesson.compound-interest.faq.estimate.q": "最終残高は保証された金額ですか？",
  "lesson.compound-interest.faq.estimate.a":
    "いいえ。利率が一定という仮定での計算上の試算です。実際の商品では、利息の計算方法、端数処理、手数料、税金、時期の決まりが異なる場合があります。",
  "lesson.compound-interest.faq.deposits.q": "毎月の積立額を追加できますか？",
  "lesson.compound-interest.faq.deposits.a":
    "この計算機ではできません。毎月の積立を含める場合は「貯蓄・積立計算」を使ってください。",
  "lesson.compound-interest.sources.title": "式の参考資料",
  "lesson.compound-interest.sources.body":
    "複利の式は、米国証券取引委員会の Investor.gov にある複利計算機でも使われています：https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator 。1円単位の丸め方と前提は上記のとおりで、実際の口座の契約とは異なる場合があります。",
} satisfies Record<keyof typeof en, string>;
