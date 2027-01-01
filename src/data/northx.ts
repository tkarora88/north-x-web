export const BRAND = {
  name: "North-X Exterior and Interior",
  shortName: "North-X",
  handle: "@north_xinteriors",
  instagramUrl: "https://www.instagram.com/north_xinteriors/",
  youtubeHandle: "@north-xdelhi",
  youtubeUrl: "https://www.youtube.com/@north-xdelhi",
  houzzUrl: "https://www.houzz.in/pro/tarun-kumar925",
  indiamartUrl: "https://www.indiamart.com/northxexteriorandinterior-newdelhi/",
  phoneDisplay: "+91 70113 92986",
  phoneHref: "tel:+917011392986",
  whatsappNumber: "917011392986",
  whatsappMessage:
    "Hi North-X Exterior and Interior, I'm interested in a quote for my property in Delhi NCR.",
  email: "admin@northxinteriors.in",
  foundingYear: 2008,
  branchAddress:
    "House No. 17, Priyadarshini Vihar, Bhama Shah Marg, In Front of Guru Harkishan Public School, Delhi — 110009",
  hours: "Tue – Sun · 10:00 AM – 8:00 PM (Monday Closed)",
  googleMapsUrl: "https://maps.app.goo.gl/RYYSgEN7pXoMHyco8",
  googleRating: "4.6",
  googleReviewCount: 19,
  geo: {
    latitude: 28.69194,
    longitude: 77.193524,
  },
};

export function buildWhatsAppLeadUrl(details: {
  source: string;
  name: string;
  phone: string;
  locality: string;
  scope: string;
  size?: string;
  budget?: string;
  timeline?: string;
}): string {
  const lines = [
    `Hi North-X Exterior and Interior (${details.source}),`,
    `Name: ${details.name}`,
    `Mobile: ${details.phone}`,
    `Locality: ${details.locality}`,
    `Scope: ${details.scope}`,
    details.size ? `Property Size: ${details.size}` : "",
    details.budget ? `Budget / Estimate: ${details.budget}` : "",
    details.timeline ? `Timeline: ${details.timeline}` : "",
  ].filter(Boolean);

  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export interface FlagshipProject {
  id: string;
  title: string;
  locality: string;
  scope: "Interior" | "Exterior" | "Turnkey";
  areaSqFt: number;
  image: string;
  summary: string;
  duration: string;
  challenge: string;
  solution: string;
  materialsUsed: string[];
  budgetHint: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "model-town-residence",
    title: "Complete Exterior Renovation",
    locality: "Civil Lines",
    scope: "Exterior",
    areaSqFt: 2850,
    image: "/images/gbp-villa-hpl-facade.jpg",
    summary:
      "End-to-end with-material exterior renovation in Civil Lines featuring Fundermax timber HPL cladding, charcoal MS louvers, and toughened glass railings.",
    duration: "14 Weeks",
    challenge:
      "Transforming an aging Civil Lines residence elevation into a modern, weather-sealed HPL and stone facade within a locked turnkey schedule.",
    solution:
      "Fabricated a galvanized MS structural sub-frame clad with Fundermax exterior HPL, architectural ACP cassettes, stone accents, and warm facade lighting.",
    materialsUsed: [
      "Fundermax weather-resistant exterior HPL sheets",
      "Heavy-duty architectural ACP sheet cladding",
      "12mm Saint-Gobain toughened facade & railing glass",
      "IP65 warm architectural LED facade illumination",
    ],
    budgetHint: "₹18L – ₹26L Exterior Turnkey",
  },
  {
    id: "pitampura-facade",
    title: "WPC Louver & ACP Sheet Work",
    locality: "Greenwood City, Gurgaon",
    scope: "Exterior",
    areaSqFt: 3200,
    image: "/images/gbp-balcony-metal-louvers.jpg",
    summary:
      "4-storey residential facade in Greenwood City, Gurgaon clad in weather-grade WPC louvers, ACP sheet paneling, and 12mm toughened glass balcony railings.",
    duration: "9 Weeks",
    challenge:
      "Upgrading an aging front elevation in Greenwood City, Gurgaon exposed to harsh summer heat and monsoon moisture.",
    solution:
      "Fabricated a galvanized MS sub-frame clad with exterior WPC louvers, CNC ACP sheet cassettes, and 12mm spigot-mounted glass railings.",
    materialsUsed: [
      "Exterior-grade UV-stabilized WPC louvers",
      "Heavy-duty architectural ACP sheet cladding",
      "12mm Saint-Gobain toughened balcony glass",
      "IP65 warm architectural facade washers",
    ],
    budgetHint: "₹14L – ₹19L Facade Range",
  },
  {
    id: "civil-lines-suite",
    title: "Civil Lines Heritage Villa Suite",
    locality: "Civil Lines",
    scope: "Interior",
    areaSqFt: 4100,
    image: "/images/gbp-living-room-interior.jpg",
    summary:
      "Bespoke master suite, walk-in glass wardrobe, acoustic paneling, and brushed brass cove illumination.",
    duration: "16 Weeks",
    challenge:
      "Modernizing a high-ceiling Civil Lines bungalow wing with acoustic privacy and concealed climate ducting without altering structural heritage proportions.",
    solution:
      "Engineered acoustic wall paneling, fluted walnut walk-in glass wardrobes, thermal-break glazing, and layered warm brass cove lighting.",
    materialsUsed: [
      "Century Architect Ply & fluted walnut veneer",
      "Fluted tinted glass walk-in wardrobe shutters",
      "Blum Legrabox concealed hardware",
      "Grohe & Kohler brushed brass bath fixtures",
    ],
    budgetHint: "₹85L+ Luxury Suite Range",
  },
  {
    id: "ashok-vihar-kitchen",
    title: "Brass & Quartz Culinary Core",
    locality: "Ashok Vihar Phase I",
    scope: "Interior",
    areaSqFt: 2200,
    image: "/images/gbp-marble-fluted-louvers.jpg",
    summary:
      "Century BWP marine ply kitchen with waterfall quartz island, Hafele tandem hardware, and concealed appliance garage.",
    duration: "10 Weeks",
    challenge:
      "Upgrading an enclosed, low-light 4BHK kitchen in Ashok Vihar Phase I into a high-storage open culinary zone for heavy daily Indian cooking.",
    solution:
      "Re-routed concealed plumbing and gas lines, installed a zero-stain waterfall quartz island, oil-resistant PU shutters, and a dedicated appliance pantry.",
    materialsUsed: [
      "Century BWP IS:710 moisture-proof carcasses",
      "Hafele Matrix tandem boxes & tall pantry units",
      "Non-porous white veined waterfall quartz",
      "Satin PU & fluted glass upper cabinetry",
    ],
    budgetHint: "₹12L – ₹18L Kitchen & Dining Range",
  },
  {
    id: "rohini-villa-turnkey",
    title: "Complete Renovation",
    locality: "Hudson Lane, Near Dr. Mukherjee Nagar",
    scope: "Turnkey",
    areaSqFt: 1850,
    image: "/images/gbp-charcoal-acp-pergola.jpg",
    summary:
      "Rapid 1-month complete facade & balcony renovation featuring charcoal ACP pergola cladding, glass railings, and architectural LED lighting.",
    duration: "1 Month",
    challenge:
      "Delivering a complete exterior and balcony renovation in Hudson Lane, Near Dr. Mukherjee Nagar within an occupied residence's strict 1-month schedule.",
    solution:
      "Pre-fabricated galvanized MS framing and ACP/WPC louver cassettes off-site for rapid 30-day mounting, balcony waterproofing, and IP65 night illumination.",
    materialsUsed: [
      "Charcoal architectural ACP sheets & pergola framing",
      "Weather-sealed WPC & aluminum louver fins",
      "12mm toughened balcony glass railings",
      "IP65 warm linear LED facade profiles",
    ],
    budgetHint: "₹14L – ₹22L 1-Month Upgrade",
  },
  {
    id: "shalimar-bagh-floor",
    title: "Warm Minimalist Builder Floor",
    locality: "Shalimar Bagh (BH Block)",
    scope: "Turnkey",
    areaSqFt: 1950,
    image: "/images/gbp-backlit-marble-wall.jpg",
    summary:
      "3BHK with-material transformation delivering custom joinery, Jaquar Artize bath suites, and false ceiling lighting.",
    duration: "12 Weeks",
    challenge:
      "Maximizing storage and daylight across a 3BHK builder floor in BH Block, Shalimar Bagh within a tight 12-week budget and timeline.",
    solution:
      "Built floor-to-ceiling sleek wardrobes, warm Saint-Gobain gypsum cove ceilings, SPC wooden flooring, and upgraded wet-area waterproofing.",
    materialsUsed: [
      "Greenply BWP & Action Tesa HDHMR",
      "Saint-Gobain Gyproc false ceiling boards",
      "Jaquar bath fittings & concealed cisterns",
      "Hettich soft-close channels & hinges",
    ],
    budgetHint: "₹32L – ₹38L 3BHK Turnkey Range",
  },
];

export const CORE_SERVICES = [
  {
    id: "exterior",
    tag: "Signature Elevations",
    title: "Exterior Front Elevation & Facade Cladding",
    description:
      "Weather-engineered Delhi NCR facades combining HPL & 4mm PVDF ACP cladding, WPC/aluminium louvers, and toughened glass railings.",
    deliverables: [
      "Fundermax HPL, ACP cassette & louver framing",
      "12mm toughened spider & spigot glass railings",
      "IP65 architectural facade illumination",
    ],
  },
  {
    id: "turnkey",
    tag: "With-Material Execution",
    title: "Turnkey Facade & Home Construction",
    description:
      "Single-contract accountability from structural civil work and exterior elevations to MEP and handover—backed by locked BOQ rates.",
    deliverables: [
      "Elevation 3D & architectural working drawings",
      "MS sub-frame, waterproofing, civil & electrical",
      "Dedicated site engineer & daily progress logs",
    ],
  },
  {
    id: "interiors",
    tag: "2BHK · 3BHK · 4BHK · Villas",
    title: "Bespoke Residential Interiors",
    description:
      "Luxury minimalist spaces tailored to North Delhi builder floors and villas—modular kitchens, wardrobes, stone work, and lighting.",
    deliverables: [
      "Factory-finished BWP modular kitchens & wardrobes",
      "Italian marble, micro-topping & acoustic walls",
      "Complete furniture, soft furnishing & handover",
    ],
  },
];

export type PropertySizeKey =
  | "Starter / Room"
  | "Kitchen / Facade"
  | "Modular Kitchen"
  | "Small Facade"
  | "1-Floor Balcony / Gate"
  | "2-Floor Front"
  | "3-Floor Front"
  | "4-Floor Builder Floor"
  | "Corner Plot / Villa"
  | "2BHK"
  | "3BHK"
  | "4BHK"
  | "Builder Floor"
  | "Villa";
export type FinishTierKey = "Essential" | "Premium" | "Luxury";
export type ScopeKey = "Interior" | "Exterior" | "Full Turnkey";

export interface EstimatorSizeOption {
  key: PropertySizeKey;
  buttonLabel: string;
  label: string;
  sqFt: number;
}

export const PROPERTY_AREAS: Record<PropertySizeKey, { label: string; sqFt: number }> = {
  "Starter / Room": { label: "Starter / 1 Room (~150 sq.ft.)", sqFt: 150 },
  "Kitchen / Facade": { label: "Kitchen / Small Facade (~300 sq.ft.)", sqFt: 300 },
  "Modular Kitchen": { label: "Modular Kitchen (~300 sq.ft.)", sqFt: 300 },
  "Small Facade": { label: "Small Front Facade (~500 sq.ft.)", sqFt: 500 },
  "1-Floor Balcony / Gate": { label: "1-Floor Balcony / Gate Facade (~800 sq.ft.)", sqFt: 800 },
  "2-Floor Front": { label: "2-Floor Front Elevation (~1,300 sq.ft.)", sqFt: 1300 },
  "3-Floor Front": { label: "3-Floor Front Elevation (~1,900 sq.ft.)", sqFt: 1900 },
  "4-Floor Builder Floor": { label: "4-Floor Builder Floor Facade (~2,600 sq.ft.)", sqFt: 2600 },
  "Corner Plot / Villa": { label: "Corner Plot / Villa Facade (~3,800 sq.ft.)", sqFt: 3800 },
  "2BHK": { label: "2 BHK (~1,150 sq.ft.)", sqFt: 1150 },
  "3BHK": { label: "3 BHK (~1,650 sq.ft.)", sqFt: 1650 },
  "4BHK": { label: "4 BHK (~2,300 sq.ft.)", sqFt: 2300 },
  "Builder Floor": { label: "Builder Floor (~2,700 sq.ft.)", sqFt: 2700 },
  Villa: { label: "Independent Villa (~4,000 sq.ft.)", sqFt: 4000 },
};

export const ESTIMATOR_SIZE_OPTIONS: Record<ScopeKey, EstimatorSizeOption[]> = {
  Interior: [
    { key: "Starter / Room", buttonLabel: "Starter / 1 Room", label: "Starter / 1 Room (~150 sq.ft.)", sqFt: 150 },
    { key: "Modular Kitchen", buttonLabel: "Modular Kitchen", label: "Modular Kitchen (~300 sq.ft.)", sqFt: 300 },
    { key: "2BHK", buttonLabel: "2BHK", label: "2 BHK (~1,150 sq.ft.)", sqFt: 1150 },
    { key: "3BHK", buttonLabel: "3BHK", label: "3 BHK (~1,650 sq.ft.)", sqFt: 1650 },
    { key: "4BHK", buttonLabel: "4BHK", label: "4 BHK (~2,300 sq.ft.)", sqFt: 2300 },
    { key: "Builder Floor", buttonLabel: "Builder Floor", label: "Builder Floor (~2,700 sq.ft.)", sqFt: 2700 },
    { key: "Villa", buttonLabel: "Villa", label: "Independent Villa (~4,000 sq.ft.)", sqFt: 4000 },
  ],
  Exterior: [
    { key: "Small Facade", buttonLabel: "Small Facade (~500 sq.ft.)", label: "Small Front Facade (~500 sq.ft.)", sqFt: 500 },
    { key: "1-Floor Balcony / Gate", buttonLabel: "1-Floor Balcony / Gate", label: "1-Floor Balcony / Gate Facade (~800 sq.ft.)", sqFt: 800 },
    { key: "2-Floor Front", buttonLabel: "2-Floor Elevation", label: "2-Floor Front Elevation (~1,300 sq.ft.)", sqFt: 1300 },
    { key: "3-Floor Front", buttonLabel: "3-Floor Elevation", label: "3-Floor Front Elevation (~1,900 sq.ft.)", sqFt: 1900 },
    { key: "4-Floor Builder Floor", buttonLabel: "4-Floor Builder Floor", label: "4-Floor Builder Floor Facade (~2,600 sq.ft.)", sqFt: 2600 },
    { key: "Corner Plot / Villa", buttonLabel: "Corner Plot / Villa", label: "Corner Plot / Villa Facade (~3,800 sq.ft.)", sqFt: 3800 },
  ],
  "Full Turnkey": [
    { key: "2BHK", buttonLabel: "2BHK", label: "2 BHK Full Turnkey (~1,150 sq.ft.)", sqFt: 1150 },
    { key: "3BHK", buttonLabel: "3BHK", label: "3 BHK Full Turnkey (~1,650 sq.ft.)", sqFt: 1650 },
    { key: "4BHK", buttonLabel: "4BHK", label: "4 BHK Full Turnkey (~2,300 sq.ft.)", sqFt: 2300 },
    { key: "Builder Floor", buttonLabel: "Builder Floor", label: "Builder Floor Full Turnkey (~2,700 sq.ft.)", sqFt: 2700 },
    { key: "Villa", buttonLabel: "Villa", label: "Independent Villa Full Turnkey (~4,000 sq.ft.)", sqFt: 4000 },
  ],
};

export const SCOPE_RATES_PER_SQFT: Record<ScopeKey, Record<FinishTierKey, number>> = {
  Interior: { Essential: 1450, Premium: 2150, Luxury: 3100 },
  Exterior: { Essential: 225, Premium: 325, Luxury: 900 },
  "Full Turnkey": { Essential: 2250, Premium: 2950, Luxury: 3950 },
};

export const SCOPE_RATE_RANGES: Record<ScopeKey, Record<FinishTierKey, [number, number]>> = {
  Exterior: {
    Essential: [200, 250],
    Premium: [300, 350],
    Luxury: [800, 1000],
  },
  Interior: {
    Essential: [1334, 1566],
    Premium: [1978, 2322],
    Luxury: [2852, 3348],
  },
  "Full Turnkey": {
    Essential: [2070, 2430],
    Premium: [2714, 3186],
    Luxury: [3634, 4266],
  },
};

export interface MaterialSpecRow {
  category: string;
  essential: string;
  premium: string;
  luxury: string;
}

export const MATERIAL_MATRIX: MaterialSpecRow[] = [
  {
    category: "Structural & Civil",
    essential: "UltraTech / ACC Cement, Tata Tiscon Fe550D, Dr. Fixit Waterproofing",
    premium: "UltraTech OPC/PPC, Tata Tiscon SD, Fosroc 2-Coat Membrane",
    luxury: "UltraTech Weather Plus, Jindal Panther/Tata SD, Mapei Epoxy & Acoustic Screed",
  },
  {
    category: "Plywood & Boards",
    essential: "Greenply / Century Sainik MR & BWP (wet zones), HDHMR shutters",
    premium: "Century Club Prime BWP IS:710, Action Tesa HDHMR, 1mm Merino Laminates",
    luxury: "Century Architect Ply BWP, Birch/Fluted Veneer, PU & Lacquered Glass",
  },
  {
    category: "Hardware & Channels",
    essential: "Ebco / Hettich Standard soft-close hinges & telescopic channels",
    premium: "Hettich InnoTech Atira / Hafele Matrix tandem boxes & tall units",
    luxury: "Blum Legrabox / Hafele Servo-Drive motorized lift-ups & concealed hinges",
  },
  {
    category: "Electrical & Lighting",
    essential: "Polycab FR cables, Havells/Legrand modular switches, Philips COB",
    premium: "Havells/Polycab FRLS, Schneider ZenCelio, Hybec dimmable architectural LEDs",
    luxury: "Finolex/Polycab FRLS, Lutron/Schneider KNX automation, Flos/Tisva profiles",
  },
  {
    category: "Sanitaryware & Bath",
    essential: "Jaquar Florentine CP fittings, Hindware / Cera vitreous fixtures",
    premium: "Jaquar Queen's / Kohler Aleo wall-hung WC, thermostatic diverters",
    luxury: "Kohler Veil / Grohe Essence brushed brass & concealed smart cisterns",
  },
  {
    category: "Exterior Aluminum & Glass",
    essential: "Jindal powder-coated aluminum louvers, 10mm toughened balcony glass",
    premium: "Jindal anodized charcoal louvers, Fundermax HPL, 12mm Saint-Gobain glass",
    luxury: "Schuco / Alumil thermal-break glazing, travertine stone & 13.52mm laminated glass",
  },
];

export interface LocalityHub {
  name: string;
  status: string;
  activeSites: number;
  completedProjects: number;
  highlightProject: string;
  specialty: string;
  testimonial: {
    quote: string;
    author: string;
    property: string;
  };
  walkthroughTitle: string;
}

export const NORTH_DELHI_HUBS: LocalityHub[] = [
  {
    name: "Model Town",
    status: "2 Live Turnkey Sites",
    activeSites: 2,
    completedProjects: 14,
    highlightProject: "300 sq.yd. Builder Floor Interior & Facade (Model Town II)",
    specialty: "With-material builder floor interiors & Italian marble suites",
    testimonial: {
      quote:
        "Every Century BWP sheet and Hettich channel matched the signed BOQ. Handover happened 4 days before our griha pravesh.",
      author: "Rajiv & Meera Malhotra",
      property: "4BHK Builder Floor, Model Town II",
    },
    walkthroughTitle: "Model Town 4BHK With-Material Walkthrough (₹62L Turnkey)",
  },
  {
    name: "Pitampura",
    status: "3 Live Elevation Sites",
    activeSites: 3,
    completedProjects: 19,
    highlightProject: "HD Block 4-Storey Aluminum Louver & Glass Facade",
    specialty: "Modern front elevations, HPL cladding & terrace glass railings",
    testimonial: {
      quote:
        "Our old plaster elevation looked dated; North-X transformed it with charcoal louvers and warm facade lighting in 8 weeks.",
      author: "Ankur Garg",
      property: "250 sq.yd. Plot, Pitampura",
    },
    walkthroughTitle: "Pitampura Exterior Facade Transformation Before & After",
  },
  {
    name: "Rohini",
    status: "2 Live Villa Sites",
    activeSites: 2,
    completedProjects: 22,
    highlightProject: "Sector 9 Corner Duplex Full Turnkey Construction",
    specialty: "End-to-end plot construction, modular kitchens & smart lighting",
    testimonial: {
      quote:
        "Weekly milestone billing and site engineer updates meant we never had to chase masons or material vendors.",
      author: "Dr. Vikas Jindal",
      property: "Sector 9 Duplex, Rohini",
    },
    walkthroughTitle: "Rohini Sector 9 Turnkey Villa Site Tour",
  },
  {
    name: "Ashok Vihar",
    status: "1 Live Renovation",
    activeSites: 1,
    completedProjects: 11,
    highlightProject: "Phase I 4BHK Modular Kitchen & Living Redesign",
    specialty: "High-traffic kitchens, PU wardrobes & acoustic ceiling systems",
    testimonial: {
      quote:
        "The quartz waterfall island and brushed brass pantry turned our kitchen into the centerpiece of the home.",
      author: "Neha & Siddharth Kapoor",
      property: "Ashok Vihar Phase I",
    },
    walkthroughTitle: "Ashok Vihar Luxury Minimalist Kitchen Tour",
  },
  {
    name: "Shalimar Bagh",
    status: "2 Live Interiors",
    activeSites: 2,
    completedProjects: 16,
    highlightProject: "BH Block 3BHK Warm Minimalist Builder Floor",
    specialty: "Space-maximizing 3BHK interiors & Kohler/Jaquar bath renovations",
    testimonial: {
      quote:
        "Transparent pricing with zero mid-project surprises. The instant estimator matched our final BOQ within 5%.",
      author: "Gaurav Arora",
      property: "BH Block, Shalimar Bagh",
    },
    walkthroughTitle: "Shalimar Bagh 3BHK Under-4-Month Handover",
  },
  {
    name: "Civil Lines",
    status: "1 Live Villa Suite",
    activeSites: 1,
    completedProjects: 7,
    highlightProject: "Heritage Bungalow Wing & Travertine Facade Upgrade",
    specialty: "Bespoke villa suites, natural stone cladding & Lutron lighting",
    testimonial: {
      quote:
        "North-X respected the bungalow's proportions while bringing in sleek Schuco glazing and fluted walnut joinery.",
      author: "Vikramaditya & Priya Sethi",
      property: "Civil Lines",
    },
    walkthroughTitle: "Civil Lines Luxury Villa Interior & Facade Preview",
  },
];

export const DELHI_NCR_ZONES = [
  {
    zone: "North Delhi (Primary Hub)",
    areas:
      "Model Town, Pitampura, Rohini, Ashok Vihar, Shalimar Bagh, Civil Lines, Priyadarshini Vihar, Gujranwala Town",
  },
  {
    zone: "West Delhi (Active Execution)",
    areas:
      "Punjabi Bagh East & West, Paschim Vihar, Rajouri Garden, Moti Nagar, Kirti Nagar",
  },
  {
    zone: "Gurgaon, Central & Delhi NCR",
    areas:
      "Greenwood City Gurgaon, Golf Course Road, Karol Bagh, Patel Nagar, Preet Vihar, and full turnkey contracts across Delhi NCR",
  },
];

export interface BeforeAfterPair {
  id: string;
  title: string;
  category: "Exterior" | "Commercial";
  location?: string;
  summary: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
}

export const BEFORE_AFTER_TRANSFORMATIONS: BeforeAfterPair[] = [
  {
    id: "four-floor-wood-stone-facade",
    title: "4-Floor Builder Floor Wood & Stone Elevation",
    category: "Exterior",
    location: "Pushpanjali Enclave",
    summary:
      "Converted an unclad RCC structure in Pushpanjali Enclave into a weather-sealed HPL timber, metal & stone facade.",
    beforeImage: "/images/gallery/before-elevation-1.jpg",
    beforeAlt: "Before North-X: unclad 4-storey RCC building structure in Pushpanjali Enclave with scaffolding",
    afterImage: "/images/gallery/after-elevation-1.jpg",
    afterAlt: "After North-X: completed 4-floor wood HPL and stone exterior elevation in Pushpanjali Enclave",
  },
  {
    id: "illuminated-night-elevation",
    title: "Architectural LED-Lit Night Elevation",
    category: "Exterior",
    location: "Hudson Lane, Near Dr. Mukherjee Nagar",
    summary:
      "Replaced exposed masonry behind scaffolding in Hudson Lane with sleek dark cladding and IP65 warm linear LED facade profiles.",
    beforeImage: "/images/gallery/before-elevation-2.jpg",
    beforeAlt: "Before North-X: bare exterior brick and plaster in Hudson Lane behind safety netting",
    afterImage: "/images/gallery/after-elevation-2.jpg",
    afterAlt: "After North-X: finished modern exterior in Hudson Lane with warm horizontal LED lighting",
  },
  {
    id: "courtyard-vertical-garden-transformation",
    title: "Courtyard Vertical Garden & Stone Wall",
    category: "Exterior",
    summary:
      "Transformed raw courtyard wall framing into waterproof timber panels, vertical greenery, stone mosaic, and warm sconces.",
    beforeImage: "/images/gallery/before-courtyard-3.jpg",
    beforeAlt: "Before North-X: courtyard wooden cladding and ceiling framework under installation",
    afterImage: "/images/gallery/int-courtyard-greenwall.jpg",
    afterAlt: "After North-X: completed courtyard vertical garden, stone mosaic, and warm lighting",
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category: "Exterior" | "Interior";
  tag: string;
  image: string;
  alt: string;
}

export const SITE_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-corner-hpl",
    title: "Corner Residence HPL & Stone Cladding in Model Town",
    category: "Exterior",
    tag: "HPL & Glass Railing",
    image: "/images/gallery/ext-corner-hpl.jpg",
    alt: "Corner residential building in Model Town with timber HPL sheets and stone facade by North-X",
  },
  {
    id: "gal-charcoal-frame",
    title: "Ongoing Project in Gurgaon",
    category: "Exterior",
    tag: "ACP Sheet",
    image: "/images/gallery/ext-charcoal-frame.jpg",
    alt: "Ongoing project in Gurgaon featuring ACP sheet facade elevation by North-X",
  },
  {
    id: "gal-wood-geometric",
    title: "Teak HPL & Geometric Dark ACP Elevation in Hudson Lane",
    category: "Exterior",
    tag: "Ongoing Installation",
    image: "/images/gallery/ext-wood-geometric.jpg",
    alt: "Ongoing teak HPL and geometric dark ACP elevation installation in Hudson Lane by North-X",
  },
  {
    id: "gal-louvers-railing",
    title: "WPC Louvers & ACP Louvers Elevation",
    category: "Exterior",
    tag: "WPC & ACP Louvers",
    image: "/images/gallery/ext-louvers-railing.jpg",
    alt: "Builder floor front elevation with WPC louvers and ACP louvers box frame by North-X",
  },
  {
    id: "gal-cantilever-hpl",
    title: "Cantilevered Timber HPL Street Wing",
    category: "Exterior",
    tag: "Cantilever Cladding",
    image: "/images/gallery/ext-cantilever-hpl.jpg",
    alt: "Cantilevered wooden HPL sheet facade with black MS trim in Delhi",
  },
  {
    id: "gal-lit-facade",
    title: "Warm Dusk-Lit 4-Storey Facade",
    category: "Exterior",
    tag: "Facade Lighting",
    image: "/images/gallery/ext-lit-facade-4f.jpg",
    alt: "Completed 4-storey Delhi residence facade illuminated at dusk by North-X",
  },
  {
    id: "gal-terrace-lounge",
    title: "Rooftop Terrace Pergola & Bar Lounge",
    category: "Interior",
    tag: "Terrace Design",
    image: "/images/gallery/int-terrace-lounge.jpg",
    alt: "Evening rooftop terrace lounge with slatted timber ceiling, stone wall and warm sconces",
  },
  {
    id: "gal-courtyard-wall",
    title: "Courtyard Vertical Garden & Stone Wall",
    category: "Interior",
    tag: "Wall Cladding",
    image: "/images/gallery/int-courtyard-greenwall.jpg",
    alt: "Outdoor courtyard wall cladding with wooden louvers, green grass panels and stone mosaic",
  },
  {
    id: "gal-master-suite",
    title: "Fluted Upholstered Headboard & Bronze Mirror",
    category: "Interior",
    tag: "Master Bedroom",
    image: "/images/gallery/int-master-bronze-mirror.jpg",
    alt: "Master bedroom suite featuring tall upholstered wall panels and beveled bronze mirror",
  },
  {
    id: "gal-modular-kitchen",
    title: "Matte Taupe & Tinted-Glass Modular Kitchen",
    category: "Interior",
    tag: "Modular Kitchen",
    image: "/images/gallery/int-modular-kitchen.jpg",
    alt: "BWP matte taupe modular kitchen with black tinted glass overhead shutters",
  },
];
