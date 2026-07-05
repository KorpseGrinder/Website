/**
 * Site-wide configuration: navigation, contact details, metadata.
 * Placeholder copy/contact — swap for the real values when provided.
 */

export const site = {
  name: "Envirya",
  legalName: "Envirya Projects Private Limited",
  tagline: "Strategic Defence & AI",
  description:
    "Envirya designs turnkey Strategic Defence & AI systems — Silent Rooms, CBRN and EMP/TEMPEST shielding, anti-espionage, and AI-driven automation. Incubated at IIT Kanpur, allied with NIT Rourkela.",
  url: "https://envirya.in",
  founded: "2019",
  incubation: "IIT Kanpur",
  alliance: "NIT Rourkela",
  contact: {
    email: "contact@envirya.in", // placeholder
    phone: "+91 00000 00000", // placeholder
    address: "Gurugram, Haryana, India", // placeholder
  },
  social: [
    { label: "LinkedIn", href: "https://in.linkedin.com/company/envirya" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/solutions" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const stats = [
  { value: "100kHz–18GHz", label: "EMP/IEMI/TEMPEST shielding range" },
  { value: "6-Sided", label: "Faraday-cage Silent Room enclosures" },
  { value: "IIT-K", label: "Incubated & research-backed" },
  { value: "Turnkey", label: "Design, build & integration" },
] as const;
