export const CASE_STUDIES = [
  {
    id: "northwind-dispatch",
    title: "Real-Time Freight Dispatch Portal",
    client: "Northwind Logistics",
    industry: "Supply Chain",
    year: "2026",
    summary:
      "Unified three regional spreadsheets and legacy portals into a single Next.js operations hub with live route telemetry.",
    challenge:
      "Dispatchers were toggling between four disconnected tools, causing 18-minute delays on time-sensitive cold-chain shipments.",
    outcome:
      "Built a streaming React workspace with optimistic updates, keyboard-first triage, and automated exception alerts.",
    impactMetric: "41% fewer support tickets",
    tags: ["Next.js", "React 19", "WebSockets", "PostgreSQL"],
    paletteTone: "sage",
  },
  {
    id: "hearthstone-patient",
    title: "Patient Intake & Care Coordination",
    client: "Hearthstone Health",
    industry: "Healthcare",
    year: "2025",
    summary:
      "Human-centered clinical intake platform designed for accessibility, low-bandwidth clinics, and strict auditability.",
    challenge:
      "Patients abandoned mobile intake forms at a 34% rate due to slow reloads and confusing multi-step validation.",
    outcome:
      "Engineered a resilient step-preserving form engine with clear inline guidance and WCAG AA contrast.",
    impactMetric: "92% form completion rate",
    tags: ["JSX", "Accessible UI", "Edge API", "HIPAA Ready"],
    paletteTone: "clay",
  },
  {
    id: "canopy-treasury",
    title: "Treasury Cashflow Workbench",
    client: "Canopy Financial",
    industry: "FinTech",
    year: "2025",
    summary:
      "High-density financial forecasting dashboard with sub-second scenario modeling and role-based approval workflows.",
    challenge:
      "CFOs waited 12+ seconds for monthly rollups to render in the browser.",
    outcome:
      "Moved heavy aggregations to streaming Server Components and virtualized interactive tables.",
    impactMetric: "11x faster report loads",
    tags: ["Next.js RSC", "Design System", "Data Viz", "Terraform"],
    paletteTone: "sand",
  },
  {
    id: "meadow-agritech",
    title: "Soil & Irrigation Telemetry Hub",
    client: "Meadow AgriTech",
    industry: "Climate & Ag",
    year: "2026",
    summary:
      "Field-ready web app helping agronomists monitor moisture sensors and schedule precision irrigation across 400+ farms.",
    challenge:
      "Existing dashboards were unreadable in bright sunlight and unusable on rural 3G connections.",
    outcome:
      "Crafted a high-contrast natural palette, offline-tolerant caching, and lightweight SVG visualizations.",
    impactMetric: "28% water savings",
    tags: ["React", "Offline Sync", "SVG Motion", "IoT Ingest"],
    paletteTone: "sage",
  },
];
