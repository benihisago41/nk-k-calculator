export const messages = {
  "steel-weight.operation.rebar": "Deformed bar (rebar)",
  "steel-weight.operation.steel-plate": "Plate",
  "steel-weight.operation.round-bar": "Round bar",
  "steel-weight.operation.steel-pipe": "Round pipe",
  "steel-weight.field.size": "Bar size",
  "steel-weight.field.length": "Length",
  "steel-weight.field.plateLength": "Length",
  "steel-weight.field.thickness": "Thickness",
  "steel-weight.field.width": "Width",
  "steel-weight.field.diameter": "Outside diameter",
  "steel-weight.field.wall": "Wall thickness",
  "steel-weight.field.quantity": "Pieces",
  "steel-weight.unit.mm": "Millimetres (mm)",
  "steel-weight.unit.m": "Metres (m)",
  "steel-weight.size.d10": "D10",
  "steel-weight.size.d13": "D13",
  "steel-weight.size.d16": "D16",
  "steel-weight.size.d19": "D19",
  "steel-weight.size.d22": "D22",
  "steel-weight.size.d25": "D25",
  "steel-weight.size.d29": "D29",
  "steel-weight.size.d32": "D32",
  "steel-weight.size.d35": "D35",
  "steel-weight.size.d38": "D38",
  "steel-weight.size.d41": "D41",
  "steel-weight.size.d51": "D51",
  "steel-weight.answer.unit": "kg",
  "steel-weight.working.rebar":
    "{size} weighs {unitMass} kg/m. {unitMass} × {length} m = {each} kg per piece. × {quantity} = {answer} kg.",
  "steel-weight.working.steel-plate":
    "{thickness} mm × 7.85 = {unitMass} kg/m². {unitMass} × ({width} mm × {plateLength} mm ÷ 1,000,000) = {each} kg per piece. × {quantity} = {answer} kg.",
  "steel-weight.working.round-bar":
    "π ÷ 4 × {diameter}² × 7.85 ÷ 1,000 = {unitMass} kg/m. × {length} m = {each} kg per piece. × {quantity} = {answer} kg.",
  "steel-weight.working.steel-pipe":
    "π × {wall} × ({diameter} − {wall}) × 7.85 ÷ 1,000 = {unitMass} kg/m. × {length} m = {each} kg per piece. × {quantity} = {answer} kg.",
  "steel-weight.visual.caption": "One piece, then the whole lot",
  "steel-weight.visual.unit-mass": "unit mass",
  "steel-weight.visual.per-metre": "{value} kg/m",
  "steel-weight.visual.per-square-metre": "{value} kg/m²",
  "steel-weight.visual.each": "per piece",
  "steel-weight.visual.pieces": "pieces",
  "steel-weight.visual.total": "total",
  "steel-weight.visual.tonnes": "in tonnes",
  "steel-weight.visual.kilograms": "{value} kg",
  "steel-weight.visual.tonne-value": "{value} t",
  "steel-weight.visual.summary":
    "One piece weighs {each}; {quantity} pieces weigh {answer}, or {tonnes}. The unit mass is {unitMass}.",
  "steel-weight.visual.description":
    "The mass of one piece is multiplied by the number of pieces. The unit mass and the total in tonnes are listed below.",
  "steel-weight.visual.alternative":
    "Unit mass, mass per piece, number of pieces and total mass are stated as numbers.",
  "steel-weight.error.invalid-field":
    "Enter a positive number. The number of pieces must be a whole number.",
  "steel-weight.error.out-of-range":
    "Use dimensions from 0.001 to 100,000 and 1 to 1,000,000 pieces.",
  "steel-weight.error.wall-too-thick":
    "The wall must be thinner than half the outside diameter.",
  "steel-weight.error.output-overflow": "The result is too large to show.",
  "lesson.steel-weight.intro.title": "How much steel weighs",
  "lesson.steel-weight.intro.body":
    "The mass of steel is its volume times its density. Structural steel is taken as 7.85 g/cm³, so a plate 1 mm thick weighs 7.85 kg per square metre. Deformed bars have ribs, so their published unit mass per metre is used instead of a circle.",
  "lesson.steel-weight.method.title": "Choose the shape and enter the sizes",
  "lesson.steel-weight.method.body":
    "Choose rebar, plate, round bar or round pipe. Enter cross-section sizes in millimetres and the length of bars and pipes in metres. The length of a plate is in millimetres, like its width.",
  "lesson.steel-weight.formula.rebar": "W = w × L × n",
  "lesson.steel-weight.formula.plate": "W = t × 7.85 × A × n",
  "lesson.steel-weight.formula.pipe":
    "W = π × t × (D − t) × 7.85 ÷ 1000 × L × n",
  "lesson.steel-weight.variable.mass": "total mass (kg)",
  "lesson.steel-weight.variable.unit-mass": "unit mass (kg/m)",
  "lesson.steel-weight.variable.length": "length of one piece (m)",
  "lesson.steel-weight.variable.thickness": "thickness (mm)",
  "lesson.steel-weight.variable.area": "area of one plate (m²)",
  "lesson.steel-weight.variable.diameter": "outside diameter (mm)",
  "lesson.steel-weight.mistakes.title": "Common mistakes",
  "lesson.steel-weight.mistakes.body":
    "The size of a deformed bar is a name, not a measured diameter: D13 has a nominal diameter of 12.7 mm. For a pipe, enter the outside diameter, not the inside one. Do not mix metres and millimetres.",
  "lesson.steel-weight.limits.title": "Assumptions and limits",
  "lesson.steel-weight.limits.body":
    "Carbon steel at 7.85 g/cm³. Stainless steel, aluminium, galvanizing, paint, laps, hooks, holes and cutting losses are not included. Published tables round the unit mass, so totals can differ slightly. An estimate only; check the drawings and the maker's tables before ordering or lifting.",
  "lesson.steel-weight.faq.q": "Can I use this for H-beams and angles?",
  "lesson.steel-weight.faq.a":
    "No. Rolled sections have rounded corners, so use the unit mass in the maker's table and multiply it by the length and the number of pieces.",
  "lesson.steel-weight.sources.title": "Method and references",
  "lesson.steel-weight.sources.body":
    "Unit mass of deformed bars: Nippon Steel construction handbook, steel bars for concrete reinforcement, JIS G 3112 (in Japanese): https://www.nipponsteel.com/product/construction/handbook/pdf/5-3.pdf . Plates, round bars and pipes use the volume and a density of 7.85 g/cm³. The examples are independent checks of the formulas.",
  "lesson.steel-weight.example.1": "100 pieces of D13, 6 m long",
  "lesson.steel-weight.example.2": "Three plates, 10 mm × 1,000 mm × 2,000 mm",
  "lesson.steel-weight.example.3": "24 pieces of D22, 8.5 m long",
} as const;
