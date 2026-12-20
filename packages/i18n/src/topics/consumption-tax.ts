export const messages = {
  "unit.usd": "USD",
  "finance.money": "\u0024{amount}",
  "finance.money.negative": "\u2212\u0024{amount}",
  "finance.percent": "{value}%",
  "consumption-tax.operation.add-tax": "Add tax",
  "consumption-tax.operation.remove-tax": "Take tax out",
  "consumption-tax.field.price.add-tax": "Price before tax",
  "consumption-tax.field.price.remove-tax": "Price including tax",
  "consumption-tax.field.rate": "Tax rate",
  "consumption-tax.field.rounding": "Rounding of the tax",
  "consumption-tax.rate-10": "10% standard",
  "consumption-tax.rate-8":
    "8% reduced (newspapers; food and drink until 31 March 2027)",
  "consumption-tax.rate-1": "1% food and drink (1 April 2027 to 31 March 2029)",
  "consumption-tax.rounding.floor": "round down",
  "consumption-tax.rounding.half-up": "round half up",
  "consumption-tax.rounding.ceil": "round up",
  "consumption-tax.answer.add-tax": "Price including tax",
  "consumption-tax.answer.remove-tax": "Price before tax",
  "consumption-tax.working.add-tax":
    "Tax = {net} × {rate} ÷ {divisor}, {rounding} = {tax}. Price including tax = {net} + {tax} = {gross}.",
  "consumption-tax.working.remove-tax":
    "Tax = {gross} × {rate} ÷ {divisor}, {rounding} = {tax}. Price before tax = {gross} − {tax} = {net}.",
  "consumption-tax.visual.caption": "Price and tax",
  "consumption-tax.visual.net": "Price before tax",
  "consumption-tax.visual.tax": "Consumption tax",
  "consumption-tax.visual.gross": "Price including tax",
  "consumption-tax.visual.summary":
    "The price including tax of {gross} is {net} before tax plus {tax} of consumption tax at {rate}.",
  "consumption-tax.visual.note":
    "Rates as published by Japan's National Tax Agency on 20 December 2026.",
  "consumption-tax.visual.description":
    "A bar splits the price including tax into the price before tax and the tax.",
  "consumption-tax.visual.alternative":
    "The price before tax, the tax and the price including tax are listed as exact amounts beside the bar.",
  "consumption-tax.error.invalid-field":
    "Enter a price of zero or more in whole currency units, and choose a rate and rounding.",
  "consumption-tax.error.output-overflow":
    "The result is outside the supported range.",
  "lesson.consumption-tax.intro.title": "Japanese consumption tax",
  "lesson.consumption-tax.intro.body":
    "Japan adds consumption tax to most sales. The standard rate is 10%. Food and drink, except alcohol and eating out, and subscribed newspapers use a reduced rate of 8%. From 1 April 2027 to 31 March 2029 the rate for food and drink is 1%; newspapers stay at 8%.",
  "lesson.consumption-tax.method.title": "Choose the direction and the rate",
  "lesson.consumption-tax.method.body":
    "Use Add tax when you know the price before tax, and Take tax out when you know the price including tax. Choose the rate by the product and the date of the sale, then the way a fraction of a yen is settled.",
  "lesson.consumption-tax.formula.add-tax": "T = N × r ÷ 100, G = N + T",
  "lesson.consumption-tax.formula.remove-tax":
    "T = G × r ÷ (100 + r), N = G − T",
  "lesson.consumption-tax.mistakes.title": "Common mistakes",
  "lesson.consumption-tax.mistakes.body":
    "Do not take 10% off a price that includes tax. The tax inside 1,100 is 1,100 × 10 ÷ 110 = 100, not 110. When one invoice lists several products, add up the prices for each rate first and round the tax once per rate.",
  "lesson.consumption-tax.limits.title": "Assumptions and limits",
  "lesson.consumption-tax.limits.body":
    "One price at one rate. The calculator does not decide which rate a product falls under, and does not cover tax returns, transitional measures or exempt sales. Shops may round in a different way. An estimate for learning, not tax advice.",
  "lesson.consumption-tax.faq.q": "Which rounding should a business use?",
  "lesson.consumption-tax.faq.a":
    "A business may round down, half up or up. On a qualified invoice the tax is rounded once for each rate, not for every line.",
  "lesson.consumption-tax.sources.title": "Method and references",
  "lesson.consumption-tax.sources.body":
    "National Tax Agency of Japan (in Japanese), rates: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6303.htm . Rounding: https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6371.htm . The lower rate from April 2027: https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/zeiritsuhikisage.htm . Checked on 20 December 2026. The examples are independent checks of the formulas.",
  "lesson.consumption-tax.example.1": "Add 10% to a price",
  "lesson.consumption-tax.example.2": "Take 8% out of a price including tax",
  "lesson.consumption-tax.example.3": "Round a fraction down",
  "lesson.consumption-tax.example.4": "Food and drink at 1%",
} as const;
