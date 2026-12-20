export const messages = {
  "earthwork-volume.operation.average-end-area": "Volume from sections",
  "earthwork-volume.operation.loose-volume": "Loose volume",
  "earthwork-volume.operation.compacted-volume": "Compacted volume",
  "earthwork-volume.operation.bank-for-fill": "Bank volume for a fill",
  "earthwork-volume.field.area1": "Area of section 1",
  "earthwork-volume.field.area2": "Area of section 2",
  "earthwork-volume.field.distance": "Distance between sections",
  "earthwork-volume.field.bank": "Bank volume",
  "earthwork-volume.field.fill": "Compacted fill volume",
  "earthwork-volume.field.looseFactor": "Change factor L",
  "earthwork-volume.field.compactFactor": "Change factor C",
  "earthwork-volume.unit.m": "Metres (m)",
  "earthwork-volume.unit.m2": "Square metres (m²)",
  "earthwork-volume.unit.m3": "Cubic metres (m³)",
  "earthwork-volume.answer.unit": "m³",
  "earthwork-volume.working.average-end-area":
    "({area1} m² + {area2} m²) ÷ 2 = {mean} m². {mean} m² × {distance} m = {answer} m³.",
  "earthwork-volume.working.loose-volume":
    "{bank} m³ × {looseFactor} = {answer} m³.",
  "earthwork-volume.working.compacted-volume":
    "{bank} m³ × {compactFactor} = {answer} m³.",
  "earthwork-volume.working.bank-for-fill":
    "{fill} m³ ÷ {compactFactor} = {answer} m³.",
  "earthwork-volume.visual.caption.sections": "The two sections and their mean",
  "earthwork-volume.visual.caption.soil-states": "The same soil in two states",
  "earthwork-volume.visual.area1": "Section 1",
  "earthwork-volume.visual.area2": "Section 2",
  "earthwork-volume.visual.mean": "Mean section",
  "earthwork-volume.visual.bank": "Bank volume (in the ground)",
  "earthwork-volume.visual.loose": "Loose volume (dug out)",
  "earthwork-volume.visual.compacted": "Compacted volume (in the fill)",
  "earthwork-volume.visual.square": "{value} m²",
  "earthwork-volume.visual.cubic": "{value} m³",
  "earthwork-volume.visual.item": "{label}: {value}",
  "earthwork-volume.visual.summary": "{items}. Answer: {answer} m³.",
  "earthwork-volume.visual.description":
    "Bars compare the two sections with their mean, or the volume of the same soil before and after the change of state.",
  "earthwork-volume.visual.alternative":
    "Every area and volume in the diagram is stated as a number beside its bar.",
  "earthwork-volume.error.invalid-field": "Enter a number.",
  "earthwork-volume.error.out-of-range":
    "Enter a value from 0 to 1,000,000,000.",
  "earthwork-volume.error.factor-range":
    "Enter a change factor from 0.1 to 10, such as 1.2 or 0.9.",
  "earthwork-volume.error.output-overflow": "The result is too large to show.",
  "lesson.earthwork-volume.intro.title": "Soil changes volume",
  "lesson.earthwork-volume.intro.body":
    "The same soil takes up a different volume in the ground, after digging and after compaction. The volume in the ground, the bank volume, is the base. L is the loose volume divided by the bank volume, and C is the compacted volume divided by the bank volume.",
  "lesson.earthwork-volume.method.title": "Choose what you need",
  "lesson.earthwork-volume.method.body":
    "Use Volume from sections to find a cut or fill from two cross-sections. Use Loose volume to plan haulage, Compacted volume to see how much fill the soil makes, and Bank volume for a fill to see how much to dig.",
  "lesson.earthwork-volume.formula.area": "V = (A₁ + A₂) ÷ 2 × d",
  "lesson.earthwork-volume.formula.loose": "Vₗ = V × L",
  "lesson.earthwork-volume.formula.compacted": "Vc = V × C, V = Vc ÷ C",
  "lesson.earthwork-volume.variable.volume": "volume between the sections",
  "lesson.earthwork-volume.factors.title": "Standard change factors",
  "lesson.earthwork-volume.factors.body":
    "Japan's Forestry Agency uses these standard values. Gravelly soil: L 1.20, C 0.90. Sand and sandy soil: L 1.20, C 0.90. Cohesive soil: L 1.25, C 0.90. Boulders and soft rock I-A: L 1.20, C 1.00. Soft rock I-B: L 1.30, C 1.15. Soft rock II: L 1.50, C 1.20. Medium-hard rock: L 1.60, C 1.25. Hard rock: L 1.65, C 1.40. Use the values in your own contract documents when they differ.",
  "lesson.earthwork-volume.mistakes.title": "Common mistakes",
  "lesson.earthwork-volume.mistakes.body":
    "Both factors start from the bank volume. To go from compacted to loose volume, multiply by L ÷ C, not by L. Rock can have a C above 1, because gaps stay between the pieces even after compaction.",
  "lesson.earthwork-volume.limits.title": "Assumptions and limits",
  "lesson.earthwork-volume.limits.body":
    "The average end area method assumes that the ground changes evenly between the sections, so use close sections where it does not. Rounding rules, settlement, losses and truck capacity are not included. An estimate only; follow the quantity rules and the specification of the project.",
  "lesson.earthwork-volume.faq.q": "How do I add up more than two sections?",
  "lesson.earthwork-volume.faq.a":
    "Calculate each pair of neighbouring sections and add the volumes. The second section of one pair is the first section of the next.",
  "lesson.earthwork-volume.sources.title": "Method and references",
  "lesson.earthwork-volume.sources.body":
    "Average end area method: Ministry of Land, Infrastructure, Transport and Tourism, quantity calculation guidelines for civil works, April 2025 (in Japanese): https://www.nilim.go.jp/lab/pbg/theme/theme2/sr/yoryo0704/ss-a-0704.pdf . Change factors: Forestry Agency, standard productivity rates, section 1-1-2 (in Japanese): https://www.rinya.maff.go.jp/j/sekou/gijutu/attach/pdf/bugakarisankou-58.pdf . The examples are independent checks of the formulas.",
  "lesson.earthwork-volume.example.1": "Two sections 20 m apart",
  "lesson.earthwork-volume.example.2": "Haul 250 m³ of cohesive soil",
  "lesson.earthwork-volume.example.3": "Compact 250 m³ of sandy soil",
  "lesson.earthwork-volume.example.4": "Dig enough for a 450 m³ fill",
} as const;
