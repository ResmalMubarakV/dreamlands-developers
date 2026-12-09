export interface AboutHighlight {
  code: string;
  title: string;
  detail: string;
}

export interface PlotHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface AmenityItem {
  code: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
}

export const NAV_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Gated Plots", href: "#plots" },
  { label: "Amenities", href: "#amenities" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    code: "01 / GATED LIVING",
    title: "Planned 75-Plot Community",
    detail:
      "A thoughtfully laid-out gated residential enclave in Palakkad designed for privacy, neighborly harmony, and long-term land value.",
  },
  {
    code: "02 / READY INFRASTRUCTURE",
    title: "Essential Utilities in Place",
    detail:
      "7m wide tar roads, proper storm drainage, individual water & KSEB electricity connections, and solar street lights across internal avenues.",
  },
  {
    code: "03 / TURNKEY CONSTRUCTION",
    title: "End-to-End Home Building",
    detail:
      "Optional turnkey home construction on your selected plot—taking your family smoothly from architectural planning to move-in ready keys.",
  },
];

export const PLOT_HIGHLIGHTS: PlotHighlight[] = [
  {
    value: "75 Plots",
    label: "Exclusive Gated Community",
    detail: "Well-demarcated residential villa plots inside a secure perimeter.",
  },
  {
    value: "6 Lakh / Cent",
    label: "Starting Rate",
    detail: "Transparent plot pricing starting at 6 Lakh / cent across 75 plots.",
  },
  {
    value: "Up to 90%",
    label: "Loan Facility",
    detail: "Bank loan facility up to 90% (subject to eligibility).",
  },
  {
    value: "7m Wide Tar Road",
    label: "Internal Road Network",
    detail: "Smooth all-weather tar roads paired with proper storm drainage.",
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    code: "01",
    title: "Gated Community (75 Plots)",
    description: "Secure, planned residential layout built for modern family living.",
  },
  {
    code: "02",
    title: "24 Hr Security Surveillance",
    description: "Round-the-clock safety and monitored entry across the enclave.",
  },
  {
    code: "03",
    title: "7m Wide Tar Road & Proper Drainage",
    description: "All-weather internal roads and engineered storm drainage.",
  },
  {
    code: "04",
    title: "Water & KSEB Connection",
    description: "Ready utility access provisioned cleanly for every plot.",
  },
  {
    code: "05",
    title: "Solar Street Lights",
    description: "Energy-efficient night illumination across internal avenues.",
  },
  {
    code: "06",
    title: "Children's Play Area & Common Park",
    description: "Dedicated green recreation space for families and children.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "01. Site Visit & Plot Selection",
    summary:
      "Tour the 75-plot gated community in Palakkad, inspect road access and amenities, and choose your preferred plot.",
  },
  {
    step: "02",
    title: "02. Up to 90% Bank Loan Processing",
    summary:
      "Our team coordinates complete documentation to help arrange up to 90% bank loan facility based on eligibility.",
  },
  {
    step: "03",
    title: "03. Plot Registration & Handover",
    summary:
      "Clear title verification, boundary demarcation, and smooth plot registration with ready water & KSEB access.",
  },
  {
    step: "04",
    title: "04. Optional Turnkey Home Construction",
    summary:
      "Partner with our residential engineering team to design and build a modern, climate-ready family home on your plot.",
  },
];

export const CONTACT_INFO = {
  company: "PATHAMNUMBER DREAMLAND DEVELOPERS PRIVATE LIMITED",
  domain: "dreamlandsdevelopers.com",
  address: "Dev Arcade, Near Polytechnic College, Marutharoad, Kootupatha, Palakkad, Pin: 678007",
  primaryWhatsapp: "916282844739",
  phones: [
    { display: "+91 6282 844 739", raw: "916282844739", isPrimaryWhatsApp: true },
    { display: "+91 6282 844 608", raw: "916282844608", isPrimaryWhatsApp: false },
    { display: "+91 9895357800", raw: "919895357800", isPrimaryWhatsApp: false },
    { display: "+91 7591990999", raw: "917591990999", isPrimaryWhatsApp: false },
  ],
  email: "dreamlandsdeveloperspkd@gmail.com",
  whatsappBase: "https://wa.me/916282844739",
};
