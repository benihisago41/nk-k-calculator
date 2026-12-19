export const messages = {
  "lumber.operation.board-feet": "Board feet",
  "lumber.operation.cubic-metres": "Cubic metres",
  "lumber.field.thickness": "Thickness",
  "lumber.field.width": "Width",
  "lumber.field.length": "Length",
  "lumber.field.quantity": "Boards",
  "lumber.unit.in": "Inches (in)",
  "lumber.unit.ft": "Feet (ft)",
  "lumber.unit.mm": "Millimetres (mm)",
  "lumber.unit.m": "Metres (m)",
  "lumber.answer.board-feet": "board ft",
  "lumber.answer.cubic-metres": "m³",
  "lumber.working.summary":
    "{thickness} in × {width} in × {length} ft ÷ 12 = {perBoard} board ft per board. × {quantity} boards = {answer} board ft.",
  "lumber.working.cubic-metres":
    "{thickness} mm × {width} mm × {length} m ÷ 1,000,000 = {perBoard} m³ per board. × {quantity} boards = {answer} m³.",
  "lumber.visual.caption": "One board, then the whole stack",
  "lumber.visual.inches": "{value} in",
  "lumber.visual.feet": "{value} ft",
  "lumber.visual.millimetres": "{value} mm",
  "lumber.visual.metres": "{value} m",
  "lumber.visual.thickness": "T {value}",
  "lumber.visual.width": "W {value}",
  "lumber.visual.length": "L {value}",
  "lumber.visual.per-board": "per board",
  "lumber.visual.boards": "boards",
  "lumber.visual.total": "total",
  "lumber.visual.summary":
    "One board {thickness} thick, {width} wide and {length} long is {perBoard}; {quantity} boards make {answer}.",
  "lumber.visual.description":
    "The board is drawn with its thickness and width enlarged so the labels stay readable.",
  "lumber.visual.alternative":
    "Thickness, width, length, volume per board, board count and total are stated as numbers in the diagram.",
  "lumber.error.invalid-field":
    "Enter a positive number. Dimensions must be greater than zero.",
  "lumber.error.out-of-range":
    "Use dimensions up to 1,000,000 and 1 to 10,000 boards.",
  "lumber.error.output-overflow": "The result is too large to show.",
  "lesson.lumber.intro.title": "Lumber volume",
  "lesson.lumber.intro.body":
    "Lumber is sold by volume, in board feet in North America and in cubic metres in most other places. A board foot is one inch thick by twelve inches wide by one foot long. Neither is a count of boards or a structural rating.",
  "lesson.lumber.method.title": "Measure the actual board",
  "lesson.lumber.method.body":
    "For board feet, enter actual measured thickness and width in inches and length in feet. For cubic metres, enter thickness and width in millimetres and length in metres. Then enter the number of whole boards. A nominal 2×6 typically measures 1.5 in × 5.5 in. If purchasing by a supplier’s nominal tally, confirm their measurement convention.",
  "lesson.lumber.formula": "B = T × W × L × n ÷ 12",
  "lesson.lumber.formula.metric": "V = T × W × L × n ÷ 1,000,000",
  "lesson.lumber.variable.board-feet": "Board feet",
  "lesson.lumber.variable.cubic-metres": "Volume in cubic metres",
  "lesson.lumber.mistakes.title": "Common mistakes",
  "lesson.lumber.mistakes.body":
    "A nominal two-by-four usually does not measure two inches by four inches. Using nominal dimensions in an actual-volume estimate overstates the wood volume.",
  "lesson.lumber.limits.title": "Assumptions and limits",
  "lesson.lumber.limits.body":
    "Positive dimensions up to one million; integer quantity 1–10,000. The volume is not rounded to a purchasing count. Species, grade, moisture, strength and waste allowances are outside scope. Material estimates only; verify measurements, product guidance and site requirements before ordering.",
  "lesson.lumber.faq.q": "Is one board foot one square foot?",
  "lesson.lumber.faq.a":
    "No. A board foot is a volume of 144 cubic inches. Square feet measure area and require a thickness to become volume.",
  "lesson.lumber.sources.title": "Method and references",
  "lesson.lumber.sources.body":
    "Thickness and width in inches times length in feet gives inch-inch-feet; dividing by 12 converts to board feet of 144 cubic inches each. Millimetres times millimetres times metres, divided by 1,000,000, gives cubic metres. Nominal-to-actual sizes vary by supplier and species.",
  "lesson.lumber.example.1": "One 1 × 12 board, 8 ft long",
  "lesson.lumber.example.2": "Four actual-size 2 × 4s",
  "lesson.lumber.example.3": "Two 2 × 6 boards, 10 ft long",
  "lesson.lumber.example.4": "Twenty 105 mm square posts, 3 m long",
} as const;
