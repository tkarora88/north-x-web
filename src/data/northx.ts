export const BRAND = {
  name: "North-X Interior Exterior",
  shortName: "North-X",
  handle: "@north_xinteriors",
  youtubeUrl: "https://www.youtube.com/@north_xinteriors",
  phoneDisplay: "+91 70113 92986",
  phoneHref: "tel:+917011392986",
  whatsappNumber: "917011392986",
  whatsappMessage:
    "Hi North-X Interior Exterior, I'm interested in a quote for my property in Delhi NCR.",
  email: "projects@northxinteriors.in",
  branchAddress:
    "House No. 16, Priyadarshini Vihar, Bhama Shah Marg, In Front of Guru Harkishan Public School, Delhi — 110009",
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
    `Hi North-X Interior Exterior (${details.source}),`,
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
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "model-town-residence",
    title: "The Charcoal & Travertine Residence",
    locality: "Model Town II",
    scope: "Turnkey",
    areaSqFt: 2850,
    image: "/images/project-model-town.jpg",
    summary:
      "End-to-end with-material builder floor interior featuring Italian Satvario flooring, fluted veneer, and Hettich modular systems.",
    duration: "14 Weeks",
  },
  {
    id: "pitampura-facade",
    title: "Louvered Monolith Elevation",
    locality: "Pitampura (HD Block)",
    scope: "Exterior",
    areaSqFt: 3200,
    image: "/images/project-pitampura-facade.jpg",
    summary:
      "4-storey builder floor facade clad in matte charcoal aluminum louvers, timber HPL, and 12mm toughened glass terrace railings.",
    duration: "9 Weeks",
  },
  {
    id: "civil-lines-suite",
    title: "Civil Lines Heritage Villa Suite",
    locality: "Civil Lines",
    scope: "Interior",
    areaSqFt: 4100,
    image: "/images/project-civil-lines.jpg",
    summary:
      "Bespoke master suite, walk-in glass wardrobe, acoustic paneling, and brushed brass cove illumination.",
    duration: "16 Weeks",
  },
  {
    id: "ashok-vihar-kitchen",
    title: "Brass & Quartz Culinary Core",
    locality: "Ashok Vihar Phase I",
    scope: "Interior",
    areaSqFt: 2200,
    image: "/images/project-ashok-vihar.jpg",
    summary:
      "Century BWP marine ply kitchen with waterfall quartz island, Hafele tandem hardware, and concealed appliance garage.",
    duration: "10 Weeks",
  },
  {
    id: "rohini-villa-turnkey",
    title: "Sector 9 Corner Duplex Facade",
    locality: "Rohini Sector 9",
    scope: "Turnkey",
    areaSqFt: 3600,
    image: "/images/project-rohini-villa.jpg",
    summary:
      "Full structural-to-handover villa execution with travertine cladding, cantilevered balcony glazing, and smart perimeter lighting.",
    duration: "8 Months",
  },
  {
    id: "shalimar-bagh-floor",
    title: "Warm Minimalist Builder Floor",
    locality: "Shalimar Bagh (BH Block)",
    scope: "Turnkey",
    areaSqFt: 1950,
    image: "/images/project-shalimar-bagh.jpg",
    summary:
      "3BHK with-material transformation delivering custom joinery, Jaquar Artize bath suites, and false ceiling lighting.",
    duration: "12 Weeks",
  },
];

export const CORE_SERVICES = [
  {
    id: "turnkey",
    tag: "With-Material Execution",
    title: "Turnkey Home Construction",
    description:
      "Single-contract accountability from structural civil work and MEP to final handover—backed by locked BOQ rates and milestone billing.",
    deliverables: [
      "Architectural & 3D working drawings",
      "Civil, waterproofing, plumbing & electrical",
      "Dedicated site engineer & daily progress logs",
    ],
  },
  {
    id: "exterior",
    tag: "Signature Elevations",
    title: "Exterior Facade Design & Execution",
    description:
      "Weather-engineered North Delhi facades combining charcoal aluminum louvers, HPL/stone cladding, and toughened roof glass railings.",
    deliverables: [
      "CNC aluminum louver & ACP/HPL framing",
      "12mm toughened spider & spigot glass railings",
      "IP65 architectural facade illumination",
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

export type PropertySizeKey = "2BHK" | "3BHK" | "4BHK" | "Builder Floor" | "Villa";
export type FinishTierKey = "Essential" | "Premium" | "Luxury";
export type ScopeKey = "Interior" | "Exterior" | "Full Turnkey";

export const PROPERTY_AREAS: Record<PropertySizeKey, { label: string; sqFt: number }> = {
  "2BHK": { label: "2 BHK (~1,150 sq.ft.)", sqFt: 1150 },
  "3BHK": { label: "3 BHK (~1,650 sq.ft.)", sqFt: 1650 },
  "4BHK": { label: "4 BHK (~2,300 sq.ft.)", sqFt: 2300 },
  "Builder Floor": { label: "Builder Floor (~2,700 sq.ft.)", sqFt: 2700 },
  Villa: { label: "Independent Villa (~4,000 sq.ft.)", sqFt: 4000 },
};

export const SCOPE_RATES_PER_SQFT: Record<ScopeKey, Record<FinishTierKey, number>> = {
  Interior: { Essential: 1450, Premium: 2150, Luxury: 3100 },
  Exterior: { Essential: 420, Premium: 680, Luxury: 1050 },
  "Full Turnkey": { Essential: 2250, Premium: 2950, Luxury: 3950 },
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
    zone: "North & Central Delhi",
    areas:
      "Model Town, Pitampura, Rohini, Ashok Vihar, Shalimar Bagh, Civil Lines, Priyadarshini Vihar",
  },
  {
    zone: "South, West & East Delhi",
    areas:
      "Greater Kailash, Defence Colony, Vasant Vihar, Punjabi Bagh, Rajouri Garden, Preet Vihar",
  },
  {
    zone: "NCR Corridors",
    areas:
      "Gurugram (DLF Phases & Golf Course Rd), Noida, Greater Noida, Faridabad, Ghaziabad",
  },
];
