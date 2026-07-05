/**
 * Solutions data — single source of truth for both the Home grid and the
 * Solutions detail page. Grouped by the two verticals seen on envirya.in.
 * Copy is realistic placeholder based on public research; refine as needed.
 */

export type Solution = {
  slug: string;
  vertical: "defence" | "ai";
  title: string;
  tagline: string;
  summary: string;
  points: string[];
  icon: IconName;
};

export type IconName =
  | "shield"
  | "wave"
  | "bolt"
  | "eye"
  | "air"
  | "cpu"
  | "doc"
  | "search";

export const verticals = {
  defence: {
    key: "defence",
    name: "Strategic Defence & Security",
    blurb:
      "Turnkey hardware-and-software systems for EMP shielding, TEMPEST, and anti-espionage — engineered into Silent Rooms, VIP bunkers, operational rooms, silos, communication shelters and data centres.",
  },
  ai: {
    key: "ai",
    name: "AI & Automation — Envirya·Xtract",
    blurb:
      "Intelligent process automation that liberates teams from manual, repetitive work — automating records, contracts and document intelligence with an AI-fortified platform.",
  },
} as const;

export const solutions: Solution[] = [
  {
    slug: "silent-rooms",
    vertical: "defence",
    title: "Silent Rooms",
    tagline: "A sealed six-sided Faraday enclosure",
    summary:
      "Composite-panel shielded enclosures that act as a Faraday cage — blocking electromagnetic, RF and acoustic signals to protect people, systems and data from interception.",
    points: [
      "Thermal, radio, acoustic, optical & electronic threat isolation",
      "Proprietary active + passive acoustic masking",
      "Integrated HVAC, electrical & architectural design",
    ],
    icon: "shield",
  },
  {
    slug: "cbrn-defence",
    vertical: "defence",
    title: "CBRN Defence",
    tagline: "Chemical · Biological · Radiological · Nuclear",
    summary:
      "Protective shelters and critical-infrastructure hardening against chemical, biological, radiological and nuclear threats, delivered as complete turnkey solutions.",
    points: [
      "Sealed, filtered protective environments",
      "Integration with critical infrastructure",
      "Comprehensive safety & reliability engineering",
    ],
    icon: "air",
  },
  {
    slug: "emp-tempest",
    vertical: "defence",
    title: "EMP / IEMI / TEMPEST Shielding",
    tagline: "100 kHz to 18 GHz protection",
    summary:
      "EMP hardening of assets and TEMPEST shielding across a 100 kHz–18 GHz range, safeguarding critical equipment and preventing emanation-based data leakage.",
    points: [
      "EMP defence & IEMI protection",
      "TEMPEST emanation security",
      "Protection for VIP bunkers, silos & data centres",
    ],
    icon: "bolt",
  },
  {
    slug: "anti-espionage",
    vertical: "defence",
    title: "Anti-Espionage",
    tagline: "Counter interception across every channel",
    summary:
      "Shielded enclosures and countermeasures that curtail espionage through thermal, acoustic, radio, optical and electronic channels — protecting sensitive conversations and systems.",
    points: [
      "Acoustic masking of room-generated sound",
      "Multi-channel signal containment",
      "Secure operational & communication rooms",
    ],
    icon: "eye",
  },
  {
    slug: "air-quality",
    vertical: "defence",
    title: "Air Quality Management",
    tagline: "Sensors, actuators & AI, unified",
    summary:
      "A software dashboard tying together hardware sensors, controllers and actuators — fortified by advanced AI algorithms for real-time environmental control.",
    points: [
      "Live monitoring dashboard",
      "Closed-loop sensor + actuator control",
      "AI-driven optimisation",
    ],
    icon: "wave",
  },
  {
    slug: "rpa-platform",
    vertical: "ai",
    title: "Robotic Process Automation",
    tagline: "A cutting-edge digital workforce",
    summary:
      "Enterprise RPA that automates repetitive processes end to end — unleashing human potential by liberating teams from manual and tedious tasks.",
    points: [
      "Process discovery & automation",
      "Enterprise-grade orchestration",
      "Measurable efficiency gains",
    ],
    icon: "cpu",
  },
  {
    slug: "contract-management",
    vertical: "ai",
    title: "Contract Management System™",
    tagline: "Powered by Envirya·Xtract",
    summary:
      "An intelligent platform automating records for the core financial and technical administration of contracts — from ingestion to search and reporting.",
    points: [
      "Automated contract records",
      "Financial & technical administration",
      "Powered by Envirya·Xtract intelligence",
    ],
    icon: "doc",
  },
  {
    slug: "document-intelligence",
    vertical: "ai",
    title: "Document Intelligence",
    tagline: "Search, extract & process",
    summary:
      "Document search, data extraction and claims-processing solutions that turn unstructured documents into structured, actionable data.",
    points: [
      "Intelligent document search",
      "Structured data extraction",
      "Healthcare claims processing",
    ],
    icon: "search",
  },
];

export const solutionsByVertical = {
  defence: solutions.filter((s) => s.vertical === "defence"),
  ai: solutions.filter((s) => s.vertical === "ai"),
};
