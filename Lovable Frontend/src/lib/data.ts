export type Listing = {
  id: string;
  title: string;
  category: string;
  seller: string;
  sellerType: string;
  location: string;
  distanceKm: number;
  quantity: string;
  pricePerUnit: number;
  unit: string;
  sustainabilityScore: number;
  carbonSaved: number;
  purity: string;
  available: string;
  description: string;
  applications: string[];
  gradient: string;
};

export const categories = [
  { name: "Scrap Metal", count: 412, blurb: "Ferrous & non-ferrous offcuts" },
  { name: "Polymers", count: 287, blurb: "HDPE, PP, PET regrind" },
  { name: "Chemicals", count: 164, blurb: "Surplus solvents & reagents" },
  { name: "Construction", count: 233, blurb: "Aggregate, fly ash, gypsum" },
  { name: "Textiles", count: 118, blurb: "Post-industrial fibre waste" },
  { name: "E-Waste", count: 96, blurb: "PCB, copper, rare earth" },
];

export const listings: Listing[] = [
  {
    id: "cu-mill-scale-01",
    title: "Copper Mill Scale — Grade A",
    category: "Scrap Metal",
    seller: "Bharat Alloys Ltd.",
    sellerType: "Tier-1 Foundry",
    location: "Nagpur, MH",
    distanceKm: 18,
    quantity: "42 tonnes",
    pricePerUnit: 38500,
    unit: "tonne",
    sustainabilityScore: 94,
    carbonSaved: 128,
    purity: "98.4% Cu",
    available: "Recurring · 12 t / month",
    description:
      "High-purity copper mill scale recovered from continuous casting lines. Consistent particle distribution, low oil residue, ready for direct smelter charge.",
    applications: ["Secondary smelting", "Alloy production", "Pigment feedstock"],
    gradient: "from-emerald-brand/25 to-teal-brand/10",
  },
  {
    id: "hdpe-regrind-02",
    title: "HDPE Blue Drum Regrind",
    category: "Polymers",
    seller: "Vidarbha Polychem",
    sellerType: "Packaging Manufacturer",
    location: "Butibori, MH",
    distanceKm: 31,
    quantity: "16 tonnes",
    pricePerUnit: 54200,
    unit: "tonne",
    sustainabilityScore: 88,
    carbonSaved: 41,
    purity: "Single-polymer, washed",
    available: "Spot lot",
    description:
      "Washed and granulated HDPE regrind from industrial drum reprocessing. Uniform 8 mm flake, MFI verified per batch with lab certificate.",
    applications: ["Pipe extrusion", "Injection moulding", "Pallet manufacturing"],
    gradient: "from-cyan-brand/25 to-blue-brand/10",
  },
  {
    id: "fly-ash-03",
    title: "Class F Fly Ash",
    category: "Construction",
    seller: "Koradi Thermal Works",
    sellerType: "Power Utility",
    location: "Koradi, MH",
    distanceKm: 24,
    quantity: "900 tonnes",
    pricePerUnit: 1450,
    unit: "tonne",
    sustainabilityScore: 91,
    carbonSaved: 640,
    purity: "LOI < 3%",
    available: "Continuous supply",
    description:
      "Dry-collected Class F fly ash with consistent fineness, suitable for blended cement and AAC block production. Bulk tanker loading available 24/7.",
    applications: ["Blended cement", "AAC blocks", "Road stabilisation"],
    gradient: "from-teal-brand/25 to-emerald-brand/10",
  },
  {
    id: "solvent-04",
    title: "Surplus Isopropyl Alcohol (Recovered)",
    category: "Chemicals",
    seller: "Kalmeshwar Pharma Park",
    sellerType: "Pharma Cluster",
    location: "Kalmeshwar, MH",
    distanceKm: 39,
    quantity: "12,000 L",
    pricePerUnit: 61,
    unit: "litre",
    sustainabilityScore: 82,
    carbonSaved: 22,
    purity: "99.1% assay",
    available: "Spot lot",
    description:
      "Distillation-recovered IPA from cleanroom operations. Full CoA with GC trace, packed in 200 L HDPE-lined drums, hazmat manifest pre-filed.",
    applications: ["Industrial cleaning", "Coatings", "Extraction processes"],
    gradient: "from-blue-brand/25 to-cyan-brand/10",
  },
  {
    id: "al-turnings-05",
    title: "Aluminium Turnings & Borings",
    category: "Scrap Metal",
    seller: "Precision Auto Components",
    sellerType: "Auto Ancillary",
    location: "Hingna, MH",
    distanceKm: 12,
    quantity: "27 tonnes",
    pricePerUnit: 142000,
    unit: "tonne",
    sustainabilityScore: 96,
    carbonSaved: 214,
    purity: "6061 series",
    available: "Recurring · 9 t / month",
    description:
      "Dry, de-oiled aluminium machining turnings segregated by alloy series. Briquetting available on request to improve melt yield.",
    applications: ["Secondary aluminium", "Die casting", "Deoxidant production"],
    gradient: "from-emerald-brand/25 to-cyan-brand/10",
  },
  {
    id: "pcb-06",
    title: "Depopulated PCB Boards",
    category: "E-Waste",
    seller: "Orange City Electronics",
    sellerType: "EMS Provider",
    location: "MIDC Nagpur, MH",
    distanceKm: 8,
    quantity: "4.5 tonnes",
    pricePerUnit: 96000,
    unit: "tonne",
    sustainabilityScore: 89,
    carbonSaved: 58,
    purity: "Mixed low-grade",
    available: "Spot lot",
    description:
      "Depopulated printed circuit boards from consumer electronics assembly. Pre-sorted, components removed, ready for hydrometallurgical recovery.",
    applications: ["Precious metal recovery", "Copper reclaim", "Rare earth extraction"],
    gradient: "from-cyan-brand/25 to-emerald-brand/10",
  },
  {
    id: "cotton-07",
    title: "Post-Industrial Cotton Yarn Waste",
    category: "Textiles",
    seller: "Deccan Spinning Mills",
    sellerType: "Textile Mill",
    location: "Amravati, MH",
    distanceKm: 152,
    quantity: "31 tonnes",
    pricePerUnit: 27500,
    unit: "tonne",
    sustainabilityScore: 85,
    carbonSaved: 74,
    purity: "100% cotton, undyed",
    available: "Recurring · 10 t / month",
    description:
      "Clean undyed cotton yarn waste from ring spinning. Baled and moisture-controlled, ideal for open-end recycled yarn production.",
    applications: ["Recycled yarn", "Nonwovens", "Wiping cloth"],
    gradient: "from-teal-brand/25 to-blue-brand/10",
  },
  {
    id: "gypsum-08",
    title: "Phospho-Gypsum By-product",
    category: "Construction",
    seller: "Wardha Fertilisers",
    sellerType: "Chemical Plant",
    location: "Wardha, MH",
    distanceKm: 76,
    quantity: "1,400 tonnes",
    pricePerUnit: 890,
    unit: "tonne",
    sustainabilityScore: 78,
    carbonSaved: 310,
    purity: "CaSO4 · 2H2O 92%",
    available: "Continuous supply",
    description:
      "Neutralised phospho-gypsum stockpile with radiological clearance certificate. Suitable for cement retarder and soil amendment applications.",
    applications: ["Cement retarder", "Plasterboard", "Soil conditioning"],
    gradient: "from-emerald-brand/20 to-teal-brand/10",
  },
];

export const storySteps = [
  {
    step: "01",
    title: "Factory generates surplus",
    body: "Production lines emit byproducts every shift. ERP and CSV feeds stream tonnage, grade and timing into wasteXchange automatically.",
  },
  {
    step: "02",
    title: "AI analyses the stream",
    body: "Historical data is modelled to classify material, verify purity claims and forecast next month's surplus before it exists.",
  },
  {
    step: "03",
    title: "Listed on the marketplace",
    body: "A verified listing is published with sustainability score, carbon delta and dynamic price guidance — no manual paperwork.",
  },
  {
    step: "04",
    title: "Buyer matched by KNN",
    body: "K-nearest-neighbour matching ranks buyers on material compatibility, proximity and live demand signals within seconds.",
  },
  {
    step: "05",
    title: "Logistics optimised",
    body: "Routes are computed for cost and emissions together, with backhaul consolidation across the industrial cluster.",
  },
  {
    step: "06",
    title: "Waste becomes raw material",
    body: "Material lands on the buyer's line as certified feedstock. Chain of custody is recorded end to end.",
  },
  {
    step: "07",
    title: "Emissions drop",
    body: "Avoided virgin extraction and diverted landfill volume are quantified per transaction for audit-grade ESG reporting.",
  },
  {
    step: "08",
    title: "The loop closes",
    body: "Every completed exchange retrains the model, tightening matches and compounding the cluster's circularity over time.",
  },
];

export const mapNodes = [
  { id: "n1", name: "Bharat Alloys", type: "producer", x: 22, y: 30, material: "Copper scale" },
  { id: "n2", name: "Vidarbha Polychem", type: "producer", x: 68, y: 22, material: "HDPE regrind" },
  { id: "n3", name: "Koradi Thermal", type: "producer", x: 46, y: 62, material: "Fly ash" },
  { id: "n4", name: "Hingna Foundry", type: "buyer", x: 79, y: 58, material: "Needs Al turnings" },
  { id: "n5", name: "Wardha Cement", type: "buyer", x: 30, y: 76, material: "Needs fly ash" },
  { id: "n6", name: "MIDC Hub", type: "hub", x: 52, y: 42, material: "Consolidation depot" },
];

export const mapRoutes = [
  { from: "n1", to: "n6", label: "18 km · 0.9 t CO₂ saved" },
  { from: "n6", to: "n4", label: "24 km · 1.4 t CO₂ saved" },
  { from: "n3", to: "n5", label: "41 km · 3.2 t CO₂ saved" },
  { from: "n2", to: "n6", label: "31 km · 1.1 t CO₂ saved" },
];

export const revenueSeries = [
  { month: "Jan", revenue: 18, waste: 240 },
  { month: "Feb", revenue: 24, waste: 310 },
  { month: "Mar", revenue: 21, waste: 288 },
  { month: "Apr", revenue: 32, waste: 402 },
  { month: "May", revenue: 38, waste: 448 },
  { month: "Jun", revenue: 46, waste: 521 },
  { month: "Jul", revenue: 54, waste: 610 },
  { month: "Aug", revenue: 61, waste: 688 },
];

export const carbonSeries = [
  { month: "Jan", saved: 120 },
  { month: "Feb", saved: 168 },
  { month: "Mar", saved: 154 },
  { month: "Apr", saved: 232 },
  { month: "May", saved: 268 },
  { month: "Jun", saved: 341 },
  { month: "Jul", saved: 398 },
  { month: "Aug", saved: 462 },
];

export const categoryMix = [
  { name: "Scrap Metal", value: 38 },
  { name: "Polymers", value: 24 },
  { name: "Construction", value: 21 },
  { name: "Chemicals", value: 11 },
  { name: "E-Waste", value: 6 },
];

export const transactions = [
  {
    id: "TX-90412",
    material: "Copper Mill Scale",
    counterparty: "Nagpur Smelters",
    tonnes: 12,
    value: "₹4.62L",
    status: "Delivered",
  },
  {
    id: "TX-90408",
    material: "HDPE Regrind",
    counterparty: "Vidarbha Pipes",
    tonnes: 6,
    value: "₹3.25L",
    status: "In transit",
  },
  {
    id: "TX-90401",
    material: "Class F Fly Ash",
    counterparty: "Wardha Cement",
    tonnes: 180,
    value: "₹2.61L",
    status: "Delivered",
  },
  {
    id: "TX-90396",
    material: "Aluminium Turnings",
    counterparty: "Hingna Castings",
    tonnes: 9,
    value: "₹12.78L",
    status: "Matched",
  },
  {
    id: "TX-90388",
    material: "Depopulated PCB",
    counterparty: "Pune Urban Mining",
    tonnes: 2.5,
    value: "₹2.40L",
    status: "Delivered",
  },
];

export const aiInsights = [
  {
    title: "Surplus forecast",
    body: "Copper scale output is projected 18% above baseline next month. Pre-list now to capture peak demand pricing.",
    tone: "emerald",
  },
  {
    title: "Route consolidation",
    body: "Three Butibori pickups can share one backhaul on Thursday — saves ₹41,000 and 1.8 t CO₂.",
    tone: "cyan",
  },
  {
    title: "New buyer match",
    body: "Pune Urban Mining scores 0.94 compatibility on your PCB lot. Response rate 92% within 4 hours.",
    tone: "teal",
  },
];
