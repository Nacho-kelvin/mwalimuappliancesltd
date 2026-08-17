export const BRAND = {
  name: "Mwalimu Appliances Limited",
  shortName: "Mwalimu Appliances",
  tagline: "Expert Care. Lasting Performance.",
  phoneDisplay: "0793 887 633",
  phoneIntl: "+254793887633",
  whatsapp: "254793887633",
  email: "danielmbuvi369@gmail.com",
  serviceArea: "Rift Valley & Central Kenya",
  addressLine: "Serving Rift Valley & Central Kenya",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  icon: string; // key into Icon map
};

export const SERVICES: Service[] = [
  {
    slug: "refrigeration",
    title: "Refrigeration Experts",
    short: "Industrial & commercial refrigerators",
    description:
      "Repair and maintenance of industrial and commercial refrigeration units — cold rooms, display chillers, and heavy-duty freezers kept running at the right temperature, every time.",
    points: [
      "Compressor & thermostat repair",
      "Cold room servicing",
      "Preventive maintenance plans",
      "Emergency breakdown response",
    ],
    icon: "fridge",
  },
  {
    slug: "air-conditioning",
    title: "Air Conditioning Services",
    short: "Installation, repair & maintenance",
    description:
      "Full lifecycle AC support — from first installation to routine servicing — across split units, ducted systems, and commercial cooling installations.",
    points: [
      "Split & ducted unit installation",
      "Gas top-up & leak detection",
      "Routine servicing contracts",
      "Full system repair",
    ],
    icon: "ac",
  },
  {
    slug: "industrial-appliance-repair",
    title: "Industrial Appliance Repair",
    short: "Heavy-duty equipment, done right",
    description:
      "Reliable repair of heavy-duty and industrial appliances used on production floors and in commercial kitchens — built around minimal downtime.",
    points: [
      "Production-line equipment repair",
      "Commercial kitchen appliances",
      "Spare parts sourcing",
      "On-site call-outs",
    ],
    icon: "gear",
  },
  {
    slug: "electrical-diagnostics",
    title: "Electrical Diagnostics",
    short: "Fault detection & inspection",
    description:
      "Fault detection and system inspection for optimal appliance performance — pinpointing electrical issues before they become costly breakdowns.",
    points: [
      "Fault tracing & diagnosis",
      "Wiring & control panel inspection",
      "Safety compliance checks",
      "Detailed diagnostic reporting",
    ],
    icon: "bolt",
  },
  {
    slug: "installation-commissioning",
    title: "Installation & Commissioning",
    short: "New equipment, set up right",
    description:
      "Professional installation and commissioning of new appliances and cooling systems, tested and signed off before we leave site.",
    points: [
      "Site assessment & planning",
      "Certified installation",
      "Commissioning & test runs",
      "Handover documentation",
    ],
    icon: "wrench",
  },
  {
    slug: "cooling-systems",
    title: "Cooling System Services",
    short: "Full cooling system upkeep",
    description:
      "End-to-end servicing of cooling systems across industrial sites — keeping temperature-sensitive operations protected year-round.",
    points: [
      "System performance audits",
      "Component replacement",
      "Seasonal maintenance",
      "24/7 breakdown support",
    ],
    icon: "snowflake",
  },
];

export const STATS = [
  { label: "Systems Serviced", value: 480, suffix: "+", mono: "SYS" },
  { label: "Avg. Response Time", value: 2, suffix: "hr", mono: "RSP" },
  { label: "Client Satisfaction", value: 98, suffix: "%", mono: "SAT" },
  { label: "Counties Covered", value: 12, suffix: "+", mono: "REG" },
];

export const VALUE_PROPS = [
  {
    title: "Experienced Technicians",
    description: "Certified engineers with hands-on industrial and commercial appliance expertise.",
  },
  {
    title: "Reliable Service",
    description: "Quality workmanship backed by a satisfaction guarantee on every job.",
  },
  {
    title: "Fast Response",
    description: "Rapid call-out across Rift Valley and Central Kenya when equipment goes down.",
  },
  {
    title: "Affordable Pricing",
    description: "Transparent, fair quotes with no hidden charges before work begins.",
  },
];
