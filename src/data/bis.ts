// BISConnect demo database.
// Every record here is SAMPLE / DEMO data for a prototype. Nothing in this file is an
// official BIS statement: each record carries a reference link and a verification flag.

export const OFFICIAL_BIS_URL = "https://www.bis.gov.in/";
export const OFFICIAL_PORTAL_URL = "https://www.manakonline.in/";

export type Category = { id: string; name: string; blurb: string };

export const CATEGORIES: Category[] = [
  { id: "electrical", name: "Electrical Appliances", blurb: "Fans, cables, wiring accessories" },
  { id: "electronics", name: "Electronics", blurb: "LED lamps, adaptors, IT equipment" },
  { id: "food", name: "Food Products", blurb: "Packaged water and food items" },
  { id: "construction", name: "Construction Materials", blurb: "Cement, steel and building inputs" },
  { id: "toys", name: "Toys", blurb: "Toys and children's play items" },
  { id: "automotive", name: "Automotive Products", blurb: "Tyres and vehicle components" },
  { id: "household", name: "Household Products", blurb: "Cookware and home utility goods" },
  { id: "ppe", name: "Personal Protective Equipment", blurb: "Helmets and safety gear" },
];

export type TestRequirement = {
  type: string;
  purpose: string;
  parameters: string[];
  reference: string;
  procedure: string;
};

export type Standard = {
  number: string;
  title: string;
  description: string;
  appliesTo: string;
  status: string;
  lastUpdated: string;
  referenceUrl: string;
  referenceLabel: string;
  /**
   * false  → demo / sample data, not confirmed against official BIS source.
   * true   → confirmed against an official BIS source; lastUpdated holds the date.
   */
  verified: boolean;
};

export type Product = {
  id: string;
  name: string;
  categoryId: string;
  aliases: string[];
  summary: string;
  standard: Standard;
  certification: {
    /** Indicative only: must be confirmed with BIS before any compliance decision. */
    /** "Not specified" is used when a backend product has no sample record to take this from. */
    indicative: "Mandatory" | "Voluntary" | "Not specified";
    scheme: string;
    note: string;
  };
  tests: TestRequirement[];
  /** Set when the backend is connected but does not have this product: sample data only. */
  sampleOnly?: true;
  /**
   * true  → record comes from the demo seed (is_demo = true in DB), or from src/data/bis.ts.
   * false → record is a verified, production-quality DB row (is_demo = false).
   * Absent (undefined) → treat as demo (conservative default).
   */
  isDemo?: boolean;
  /**
   * The UUID of the primary bis_standards row in Supabase.
   * Present only when the product was loaded from the database.
   * Used to look up certification_requirements and required_documents.
   */
  standardId?: string | undefined;
};

const UNVERIFIED_STATUS = "Not verified (demo record)";
const UNVERIFIED_DATE = "Not available in demo data";

function std(number: string, title: string, description: string, appliesTo: string): Standard {
  return {
    number,
    title,
    description,
    appliesTo,
    status: UNVERIFIED_STATUS,
    lastUpdated: UNVERIFIED_DATE,
    referenceUrl: OFFICIAL_BIS_URL,
    referenceLabel: "Bureau of Indian Standards (bis.gov.in)",
    verified: false,
  };
}

const SCHEME_ISI = "Product certification (ISI mark) scheme: indicative";
const SCHEME_CRS = "Compulsory registration scheme: indicative";
const CERT_NOTE =
  "Shown as an indicative sample only. Whether certification is compulsory depends on the latest government orders. Confirm with BIS.";

export const PRODUCTS: Product[] = [
  {
    id: "electric-fans",
    name: "Electric Fans",
    categoryId: "electrical",
    aliases: ["ceiling fan", "fan", "electric ceiling fan"],
    summary: "Ceiling-type electric fans used in homes, offices and shops.",
    standard: std(
      "IS 374",
      "Electric ceiling type fans: Specification",
      "Covers general, safety and performance requirements for ceiling-type electric fans, such as air delivery and electrical safety.",
      "Ceiling fans for household and similar use.",
    ),
    certification: { indicative: "Mandatory", scheme: SCHEME_ISI, note: CERT_NOTE },
    tests: [
      {
        type: "Electrical safety test",
        purpose: "Checks that the fan cannot give an electric shock in normal use.",
        parameters: ["Insulation resistance", "High-voltage withstand", "Earthing continuity"],
        reference: "IS 374",
        procedure:
          "The fan is connected to test equipment that applies a high voltage and measures any current leaking to the body.",
      },
      {
        type: "Air delivery and performance test",
        purpose: "Confirms the fan moves enough air for its size and power.",
        parameters: ["Air delivery", "Power input", "Rotational speed"],
        reference: "IS 374",
        procedure:
          "The fan runs in a test chamber at rated voltage while air flow, speed and power use are measured.",
      },
      {
        type: "Temperature rise test",
        purpose: "Makes sure the motor does not overheat during long use.",
        parameters: ["Winding temperature", "Bearing temperature"],
        reference: "IS 374",
        procedure:
          "The fan is run continuously until temperatures settle, then the rise above room temperature is recorded.",
      },
    ],
  },
  {
    id: "helmets",
    name: "Helmets",
    categoryId: "ppe",
    aliases: ["two wheeler helmet", "motorcycle helmet", "protective helmet", "bike helmet"],
    summary: "Protective helmets worn by two-wheeler riders.",
    standard: std(
      "IS 4151",
      "Protective helmets for two wheeler riders: Specification",
      "Covers construction, materials and performance requirements for helmets that protect a rider's head in a crash.",
      "Helmets for riders of motorcycles, scooters and similar two wheelers.",
    ),
    certification: { indicative: "Mandatory", scheme: SCHEME_ISI, note: CERT_NOTE },
    tests: [
      {
        type: "Impact absorption test",
        purpose: "Checks how well the helmet cushions the head during a hit.",
        parameters: ["Peak force or acceleration passed to the headform"],
        reference: "IS 4151",
        procedure:
          "A helmet fitted on a model head is dropped onto a hard anvil and the shock reaching the head is measured.",
      },
      {
        type: "Retention system (strap) test",
        purpose: "Makes sure the helmet stays on the head in an accident.",
        parameters: ["Strap strength", "Strap stretch", "Buckle hold"],
        reference: "IS 4151",
        procedure: "A load is applied to the chin strap and its stretch and holding ability are checked.",
      },
      {
        type: "Penetration resistance test",
        purpose: "Confirms sharp objects cannot pierce the shell and reach the head.",
        parameters: ["Shell penetration by a pointed striker"],
        reference: "IS 4151",
        procedure: "A pointed weight is dropped on the shell to see whether it touches the model head inside.",
      },
    ],
  },
  {
    id: "cement",
    name: "Cement",
    categoryId: "construction",
    aliases: ["opc", "ordinary portland cement", "portland cement"],
    summary: "Ordinary Portland cement used in general construction.",
    standard: std(
      "IS 269",
      "Ordinary Portland cement: Specification",
      "Covers manufacture, chemical and physical requirements for ordinary Portland cement.",
      "Ordinary Portland cement for concrete, mortar and plaster work.",
    ),
    certification: { indicative: "Mandatory", scheme: SCHEME_ISI, note: CERT_NOTE },
    tests: [
      {
        type: "Compressive strength test",
        purpose: "Shows how much load hardened cement can carry.",
        parameters: ["Strength of mortar cubes at set curing ages"],
        reference: "IS 269",
        procedure:
          "Cement mortar cubes are cast, cured in water and crushed in a machine after fixed numbers of days.",
      },
      {
        type: "Setting time test",
        purpose: "Checks the cement stays workable long enough and then hardens in time.",
        parameters: ["Initial setting time", "Final setting time"],
        reference: "IS 269",
        procedure: "A needle is lowered into cement paste at intervals to see when it stops sinking in.",
      },
      {
        type: "Fineness and soundness test",
        purpose: "Confirms the cement is ground finely and will not expand and crack later.",
        parameters: ["Specific surface (fineness)", "Expansion (soundness)"],
        reference: "IS 269",
        procedure: "Fineness is measured with an air-flow apparatus; expansion is measured after heating a sample.",
      },
    ],
  },
  {
    id: "pressure-cookers",
    name: "Pressure Cookers",
    categoryId: "household",
    aliases: ["domestic pressure cooker", "cooker"],
    summary: "Domestic pressure cookers used for home cooking.",
    standard: std(
      "IS 2347",
      "Domestic pressure cookers: Specification",
      "Covers materials, construction and safety requirements for pressure cookers used in homes.",
      "Pressure cookers for domestic cooking.",
    ),
    certification: { indicative: "Mandatory", scheme: SCHEME_ISI, note: CERT_NOTE },
    tests: [
      {
        type: "Pressure (proof) test",
        purpose: "Makes sure the cooker body can safely hold more than its working pressure.",
        parameters: ["Proof pressure", "Leakage", "Permanent deformation"],
        reference: "IS 2347",
        procedure: "The cooker is filled and pressurised above normal working pressure and checked for leaks or bulging.",
      },
      {
        type: "Safety device operation test",
        purpose: "Confirms the safety valve releases steam before pressure becomes dangerous.",
        parameters: ["Pressure regulator operation", "Safety relief operation"],
        reference: "IS 2347",
        procedure: "The main vent is blocked on purpose and the pressure at which the safety device opens is recorded.",
      },
      {
        type: "Material and construction check",
        purpose: "Checks the metal and parts are suitable for contact with food and heat.",
        parameters: ["Material grade", "Wall thickness", "Handle fixing"],
        reference: "IS 2347",
        procedure: "Samples are measured and inspected, and material composition is checked against the standard.",
      },
    ],
  },
  {
    id: "toys",
    name: "Toys",
    categoryId: "toys",
    aliases: ["toy", "children toys", "kids toys", "soft toys"],
    summary: "Toys and play items intended for children.",
    standard: std(
      "IS 9873 (Part 1)",
      "Safety of toys: Safety aspects related to mechanical and physical properties",
      "Covers physical and mechanical safety of toys, such as small parts, sharp edges and points. Other parts of the series cover flammability and chemical safety.",
      "Toys for children; other parts of IS 9873 may also apply.",
    ),
    certification: { indicative: "Mandatory", scheme: SCHEME_ISI, note: CERT_NOTE },
    tests: [
      {
        type: "Small parts and sharp edge test",
        purpose: "Protects children from choking and cuts.",
        parameters: ["Small parts", "Sharp edges", "Sharp points"],
        reference: "IS 9873 (Part 1)",
        procedure: "Parts are checked in a small-parts cylinder and edges and points are tested with special gauges.",
      },
      {
        type: "Mechanical strength test",
        purpose: "Checks the toy does not break into dangerous pieces during play.",
        parameters: ["Drop", "Pull (tension)", "Twist (torque)"],
        reference: "IS 9873 (Part 1)",
        procedure: "The toy is dropped, pulled and twisted with set forces, then checked again for hazards.",
      },
      {
        type: "Flammability and chemical safety",
        purpose: "Checks the toy does not catch fire easily or release harmful substances.",
        parameters: ["Burning behaviour", "Migration of certain elements"],
        reference: "IS 9873 (Part 2) and (Part 3)",
        procedure: "Materials are exposed to a small flame, and samples are tested in a laboratory for harmful elements.",
      },
    ],
  },
  {
    id: "packaged-drinking-water",
    name: "Packaged Drinking Water",
    categoryId: "food",
    aliases: ["bottled water", "drinking water", "water bottle", "mineral water"],
    summary: "Drinking water sold in sealed bottles, jars or pouches.",
    standard: std(
      "IS 14543",
      "Packaged drinking water (other than packaged natural mineral water): Specification",
      "Covers quality, hygiene, packing and labelling requirements for packaged drinking water.",
      "Packaged drinking water other than natural mineral water.",
    ),
    certification: { indicative: "Mandatory", scheme: SCHEME_ISI, note: CERT_NOTE },
    tests: [
      {
        type: "Microbiological test",
        purpose: "Makes sure the water is free from harmful germs.",
        parameters: ["Coliform bacteria", "E. coli", "Other indicator organisms"],
        reference: "IS 14543",
        procedure: "Water samples are filtered and incubated on growth media to see whether any organisms grow.",
      },
      {
        type: "Chemical parameters test",
        purpose: "Checks dissolved substances are within safe limits.",
        parameters: ["pH", "Total dissolved solids", "Heavy metals", "Pesticide residues"],
        reference: "IS 14543",
        procedure: "Samples are analysed with laboratory instruments and results are compared with the limits.",
      },
      {
        type: "Physical and sensory test",
        purpose: "Confirms the water looks, smells and tastes acceptable.",
        parameters: ["Colour", "Odour", "Taste", "Turbidity"],
        reference: "IS 14543",
        procedure: "The sample is examined by trained testers and measured with a turbidity meter.",
      },
    ],
  },
  {
    id: "led-lamps",
    name: "LED Lamps",
    categoryId: "electronics",
    aliases: ["led bulb", "led light", "bulb", "self ballasted led lamp"],
    summary: "Self-ballasted LED lamps (LED bulbs) for general lighting.",
    standard: std(
      "IS 16102 (Part 1)",
      "Self-ballasted LED lamps for general lighting services: Safety requirements",
      "Covers safety requirements for LED lamps with built-in control gear. Part 2 of the series covers performance.",
      "LED bulbs for household and similar general lighting.",
    ),
    certification: { indicative: "Mandatory", scheme: SCHEME_CRS, note: CERT_NOTE },
    tests: [
      {
        type: "Electrical safety test",
        purpose: "Checks a person cannot touch live parts or get a shock.",
        parameters: ["Insulation resistance", "Electric strength", "Protection against accidental contact"],
        reference: "IS 16102 (Part 1)",
        procedure: "A test finger and high-voltage equipment are used to check live parts are safely enclosed.",
      },
      {
        type: "Cap and mechanical strength test",
        purpose: "Makes sure the lamp cap does not come loose in the holder.",
        parameters: ["Torque resistance of cap", "Cap dimensions"],
        reference: "IS 16102 (Part 1)",
        procedure: "A twisting force is applied between cap and bulb, and the cap is checked with gauges.",
      },
      {
        type: "Heat and fault condition test",
        purpose: "Confirms the lamp stays safe when hot or when a part fails.",
        parameters: ["Resistance to heat", "Behaviour under fault conditions"],
        reference: "IS 16102 (Part 1)",
        procedure: "The lamp is heated and operated with simulated faults to see that it does not catch fire or expose live parts.",
      },
    ],
  },
  {
    id: "electrical-cables",
    name: "Electrical Cables",
    categoryId: "electrical",
    aliases: ["pvc cable", "wire", "house wire", "pvc insulated cable", "cable"],
    summary: "PVC insulated cables and wires used for house and building wiring.",
    standard: std(
      "IS 694",
      "Polyvinyl chloride insulated unsheathed and sheathed cables/cords with rigid and flexible conductor for rated voltages up to and including 450/750 V",
      "Covers construction, materials and tests for PVC insulated cables and cords used in low-voltage wiring.",
      "PVC insulated wires and cables for domestic and industrial wiring.",
    ),
    certification: { indicative: "Mandatory", scheme: SCHEME_ISI, note: CERT_NOTE },
    tests: [
      {
        type: "Conductor resistance test",
        purpose: "Checks the copper or aluminium conductor carries current without excess loss.",
        parameters: ["Resistance per kilometre at a reference temperature"],
        reference: "IS 694",
        procedure: "A measured length of cable is connected to a resistance bridge and the reading is corrected for temperature.",
      },
      {
        type: "High-voltage test",
        purpose: "Makes sure the insulation does not break down under voltage.",
        parameters: ["Withstand voltage", "Insulation resistance"],
        reference: "IS 694",
        procedure: "The cable is dipped in water and a high voltage is applied between conductor and water for a set time.",
      },
      {
        type: "Insulation and flame test",
        purpose: "Confirms insulation is thick enough and does not spread fire.",
        parameters: ["Insulation thickness", "Flame retardance"],
        reference: "IS 694",
        procedure: "Insulation is measured under magnification and a sample is exposed to a flame to see whether it self-extinguishes.",
      },
    ],
  },
  {
    id: "automotive-tyres",
    name: "Automotive Tyres",
    categoryId: "automotive",
    aliases: ["tyre", "tire", "car tyre", "pneumatic tyre"],
    summary: "Pneumatic tyres for passenger cars.",
    standard: std(
      "IS 15633",
      "Automotive vehicles: Pneumatic tyres for passenger car vehicles: Diagonal and radial ply: Specification",
      "Covers dimensions, markings and performance requirements for passenger car tyres.",
      "New pneumatic tyres for passenger cars.",
    ),
    certification: { indicative: "Mandatory", scheme: SCHEME_ISI, note: CERT_NOTE },
    tests: [
      {
        type: "Load and speed endurance test",
        purpose: "Checks the tyre survives long running at its rated load and speed.",
        parameters: ["Endurance under load", "High-speed performance"],
        reference: "IS 15633",
        procedure: "The inflated tyre is run against a rotating drum for hours under load and then inspected for damage.",
      },
      {
        type: "Dimension check",
        purpose: "Makes sure the tyre fits the rim and vehicle correctly.",
        parameters: ["Section width", "Overall diameter"],
        reference: "IS 15633",
        procedure: "The tyre is mounted, inflated and measured after a resting period.",
      },
      {
        type: "Strength test",
        purpose: "Confirms the tyre resists punctures and stays seated on the rim.",
        parameters: ["Plunger (breaking) energy", "Bead unseating resistance"],
        reference: "IS 15633",
        procedure: "A rounded plunger is pressed into the tread, and side force is applied to see whether the bead leaves the rim.",
      },
    ],
  },
  {
    id: "steel-bars",
    name: "Steel Reinforcement Bars",
    categoryId: "construction",
    aliases: ["tmt bar", "rebar", "steel bar", "tmt", "reinforcement"],
    summary: "Deformed steel bars used to reinforce concrete.",
    standard: std(
      "IS 1786",
      "High strength deformed steel bars and wires for concrete reinforcement: Specification",
      "Covers chemical composition, strength and surface pattern requirements for reinforcement bars.",
      "Deformed steel bars and wires for reinforced concrete.",
    ),
    certification: { indicative: "Mandatory", scheme: SCHEME_ISI, note: CERT_NOTE },
    tests: [
      {
        type: "Tensile test",
        purpose: "Shows how much pulling force the bar can take before it stretches and breaks.",
        parameters: ["Yield strength", "Tensile strength", "Elongation"],
        reference: "IS 1786",
        procedure: "A bar sample is pulled in a testing machine until it breaks, and the forces are recorded.",
      },
      {
        type: "Bend and rebend test",
        purpose: "Checks the bar can be bent on site without cracking.",
        parameters: ["Surface cracks after bending"],
        reference: "IS 1786",
        procedure: "The bar is bent around a pin, heated, bent back, and inspected for cracks.",
      },
      {
        type: "Chemical composition test",
        purpose: "Confirms the steel has the right mix of elements.",
        parameters: ["Carbon", "Sulphur", "Phosphorus"],
        reference: "IS 1786",
        procedure: "A sample is analysed with a spectrometer and compared with the permitted limits.",
      },
    ],
  },
  {
    id: "power-adaptors",
    name: "Power Adaptors",
    categoryId: "electronics",
    aliases: ["charger", "mobile charger", "adapter", "power adapter", "laptop adaptor"],
    summary: "Power adaptors and chargers for phones, laptops and IT equipment.",
    standard: std(
      "IS 13252 (Part 1)",
      "Information technology equipment: Safety: General requirements",
      "Covers safety requirements for information technology equipment, including power adaptors, against shock, fire and heat hazards.",
      "Adaptors and chargers used with IT and communication equipment.",
    ),
    certification: { indicative: "Mandatory", scheme: SCHEME_CRS, note: CERT_NOTE },
    tests: [
      {
        type: "Electric strength test",
        purpose: "Checks the insulation between mains and output can withstand high voltage.",
        parameters: ["Withstand voltage between input and output"],
        reference: "IS 13252 (Part 1)",
        procedure: "A high test voltage is applied across the insulation for a set time to confirm it does not break down.",
      },
      {
        type: "Touch current test",
        purpose: "Makes sure only a tiny, safe current can reach the user.",
        parameters: ["Touch (leakage) current"],
        reference: "IS 13252 (Part 1)",
        procedure: "The adaptor is powered and the current flowing through a measuring network to touchable parts is read.",
      },
      {
        type: "Heating and abnormal operation test",
        purpose: "Confirms the adaptor does not overheat or catch fire, even with a fault.",
        parameters: ["Temperature rise", "Overload and short-circuit behaviour"],
        reference: "IS 13252 (Part 1)",
        procedure: "The adaptor runs at full load and under simulated faults while its temperatures are monitored.",
      },
    ],
  },
];

export type DocItem = { id: string; label: string };
export type DocCategory = { id: string; name: string; items: DocItem[] };

/** General, indicative document checklist. Exact needs depend on the certification scheme. */
export const DOCUMENT_CATEGORIES: DocCategory[] = [
  {
    id: "product",
    name: "Product specifications",
    items: [
      { id: "product-description", label: "Product description and list of models or varieties" },
      { id: "product-drawings", label: "Technical drawings or datasheet" },
      { id: "product-labels", label: "Label, marking and packaging details" },
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing details",
    items: [
      { id: "mfg-address", label: "Factory address and layout plan" },
      { id: "mfg-process", label: "Manufacturing process flow chart" },
      { id: "mfg-machinery", label: "List of manufacturing machinery" },
    ],
  },
  {
    id: "business",
    name: "Business registration documents",
    items: [
      { id: "biz-registration", label: "Proof of business registration" },
      { id: "biz-signatory", label: "Identity proof of the authorised signatory" },
      { id: "biz-premises", label: "Proof of address of the premises" },
    ],
  },
  {
    id: "tests",
    name: "Test reports, where applicable",
    items: [
      { id: "test-product", label: "Product test report as per the applicable Indian Standard" },
      { id: "test-materials", label: "Raw material or component test certificates" },
    ],
  },
  {
    id: "quality",
    name: "Quality control information",
    items: [
      { id: "qc-equipment", label: "List of test equipment with calibration records" },
      { id: "qc-plan", label: "In-house quality control and inspection plan" },
      { id: "qc-staff", label: "Details of quality control personnel" },
    ],
  },
  {
    id: "application",
    name: "Application-related documents",
    items: [
      { id: "app-form", label: "Completed application form" },
      { id: "app-fee", label: "Record of fee payment" },
      { id: "app-authorisation", label: "Authorisation letter or representative details" },
    ],
  },
];

export const ALL_DOC_ITEMS: DocItem[] = DOCUMENT_CATEGORIES.flatMap((c) => c.items);

export type Lab = {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  /** null = not verified, so nothing is shown. */
  contact: string | null;
  categoryIds: string[];
  capabilities: string[];
  recognition: string;
  referenceUrl: string;
};

const LAB_RECOGNITION = "Not verified. Demo record, not a BIS-recognised laboratory listing.";

function lab(
  n: number,
  focus: string,
  city: string,
  state: string,
  categoryIds: string[],
  capabilities: string[],
): Lab {
  return {
    id: `demo-lab-${n}`,
    name: `Demo Lab ${String(n).padStart(2, "0")}: ${focus}`,
    city,
    state,
    address: `Sample address, Industrial Area, ${city}, ${state} (placeholder)`,
    contact: null,
    categoryIds,
    capabilities,
    recognition: LAB_RECOGNITION,
    referenceUrl: OFFICIAL_BIS_URL,
  };
}

export const LABS: Lab[] = [
  lab(1, "Electrical Safety Testing", "New Delhi", "Delhi", ["electrical", "electronics"], [
    "Electrical safety",
    "Insulation and high-voltage tests",
    "Fan performance",
  ]),
  lab(2, "Electronics and Lighting Testing", "Bengaluru", "Karnataka", ["electronics", "electrical"], [
    "LED lamp safety",
    "IT equipment safety",
    "Touch current",
  ]),
  lab(3, "Food and Water Analysis", "Mumbai", "Maharashtra", ["food"], [
    "Microbiological analysis",
    "Chemical analysis of water",
    "Heavy metals",
  ]),
  lab(4, "Building Materials Testing", "Hyderabad", "Telangana", ["construction"], [
    "Cement physical tests",
    "Steel tensile and bend tests",
    "Chemical composition",
  ]),
  lab(5, "Toy and Consumer Product Safety", "Chennai", "Tamil Nadu", ["toys", "household"], [
    "Toy mechanical safety",
    "Flammability",
    "Migration of elements",
  ]),
  lab(6, "Automotive Component Testing", "Pune", "Maharashtra", ["automotive", "ppe"], [
    "Tyre endurance",
    "Helmet impact absorption",
    "Dimensional checks",
  ]),
  lab(7, "Household Goods and Cookware Testing", "Ahmedabad", "Gujarat", ["household", "food"], [
    "Pressure cooker proof test",
    "Material grade checks",
    "Safety device operation",
  ]),
  lab(8, "Protective Equipment Testing", "Kolkata", "West Bengal", ["ppe", "construction"], [
    "Helmet penetration resistance",
    "Retention system strength",
    "Material tests",
  ]),
];

export const POPULAR_SEARCHES = [
  "Electric Fans",
  "Helmets",
  "LED Lamps",
  "Packaged Drinking Water",
  "Cement",
  "Toys",
];

export const CERTIFICATION_PROCESS = [
  {
    title: "Register on the official BIS portal",
    detail: "Create an applicant account on the official BIS online portal for the relevant scheme.",
  },
  {
    title: "Submit the application",
    detail: "Fill in the application, upload the required documents and pay the applicable fee.",
  },
  {
    title: "Get the product tested",
    detail: "Samples are tested against the applicable Indian Standard in a laboratory accepted by BIS.",
  },
  {
    title: "Factory assessment, where the scheme requires it",
    detail: "BIS may assess the manufacturing and quality control set-up at the factory.",
  },
  {
    title: "BIS review and decision",
    detail: "BIS reviews the application and test results and decides whether to grant a licence or registration.",
  },
  {
    title: "Use the Standard Mark and stay compliant",
    detail: "After a grant, the mark is used as per the terms, with ongoing surveillance and renewals.",
  },
];

export function getCategory(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function categoryName(id: string): string {
  return getCategory(id)?.name ?? "Uncategorised";
}

export function labsForCategory(categoryId: string): Lab[] {
  return LABS.filter((l) => l.categoryIds.includes(categoryId));
}
