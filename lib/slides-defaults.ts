import type { SlidesConfig } from "./customize";

export const SLIDE_DEFAULTS: SlidesConfig = {
  // 02 ─────────────────────────────────────────────────────────────────────
  problem: {
    title: "Billing breaks the moment",
    titleAccent: "you meter usage.",
    subtitle:
      "Every SaaS company moving to usage-based pricing hits the same wall: the billing stack they have was built for flat subscriptions, and it can't keep up.",
    points: [
      {
        heading: "Spreadsheets at scale",
        body: "Finance reconciles usage by hand every month — error-prone, a week late, and impossible to audit.",
      },
      {
        heading: "An engineering tax",
        body: "Engineers rebuild metering for every pricing change, stealing roadmap from the actual product.",
      },
      {
        heading: "Silent revenue leakage",
        body: "Un-metered events and rounding gaps quietly leak revenue before anyone notices it's gone.",
      },
    ],
    stat: {
      count: { to: 4, suffix: "%" },
      label: "of usage revenue leaks through manual billing",
    },
  },

  // 03 ─────────────────────────────────────────────────────────────────────
  solution: {
    title: "One pipeline from",
    titleAccent: "event to invoice.",
    subtitle:
      "Cadence sits between your product and your ledger — metering every event, pricing it in real time, and closing the books without a spreadsheet in sight.",
    steps: [
      {
        roman: "I",
        name: "Meter",
        promise: "Capture every event.",
        body: "A drop-in SDK and warehouse sync stream usage into a single ledger — no custom pipelines to maintain.",
      },
      {
        roman: "II",
        name: "Price",
        promise: "Change pricing without engineering.",
        body: "Model tiers, credits, minimums and overages in a visual editor; ship a pricing change in an afternoon.",
      },
      {
        roman: "III",
        name: "Invoice",
        promise: "Close the books on time.",
        body: "Automated invoicing and revenue recognition that finance can trust and auditors can follow.",
      },
    ],
  },

  // 04 ─────────────────────────────────────────────────────────────────────
  market: {
    title: "A market being rebuilt",
    titleAccent: "around usage.",
    subtitle:
      "Usage-based pricing went from niche to default in three years. Every team that adopts it has to rebuild billing — and most start the year they outgrow Stripe metering.",
    segments: [
      {
        key: "tam",
        label: "TAM · Global billing & monetization software",
        count: { to: 14.2, prefix: "$", suffix: "B", decimals: 1 },
        pct: 100,
        body: "Growing 16% CAGR as usage and hybrid pricing become the norm across B2B software.",
      },
      {
        key: "sam",
        label: "SAM · Usage-based billing for B2B SaaS (NA + EU)",
        count: { to: 3.4, prefix: "$", suffix: "B", decimals: 1 },
        pct: 30,
        body: "Software companies on usage or hybrid models who need real metering, not a spreadsheet.",
      },
      {
        key: "som",
        label: "SOM · Series-A-and-earlier teams adopting usage pricing",
        count: { to: 180, prefix: "$", suffix: "M" },
        pct: 9,
        body: "Our wedge: teams making the switch in the next three years, when billing is still moldable.",
      },
    ],
    insight:
      "We meet customers at the exact moment they outgrow Stripe metering — before they've built the wrong thing in-house.",
  },

  // 05 ─────────────────────────────────────────────────────────────────────
  product: {
    title: "Built for how usage",
    titleAccent: "pricing actually works.",
    subtitle:
      "Not a subscription tool with metering bolted on. A metering engine with billing built around it — warehouse-native from the first event.",
    features: [
      {
        name: "Warehouse-native metering",
        body: "Sync usage straight from Snowflake or BigQuery. Your data stays the source of truth.",
      },
      {
        name: "Visual pricing studio",
        body: "Compose tiers, credits, minimums and overages without writing a line of code.",
      },
      {
        name: "Real-time spend alerts",
        body: "Customers see live usage and budget alerts, cutting invoice disputes nearly in half.",
      },
      {
        name: "Audit-ready rev rec",
        body: "ASC 606-aligned revenue recognition, exported to your ERP automatically.",
      },
    ],
    note: "SOC 2 Type II · 99.99% metering uptime · in production with 40+ teams.",
  },

  // 06 ─────────────────────────────────────────────────────────────────────
  traction: {
    title: "The curve is",
    titleAccent: "bending up.",
    subtitle:
      "Twelve months from first paying customer. Net revenue retention above 130% means accounts grow with us — usage compounds without new sales spend.",
    metrics: [
      { label: "ARR",               value: "$420K", target: "→ $1.2M",  count: { to: 420, prefix: "$", suffix: "K" },               series: [60, 90, 130, 190, 250, 320, 380, 420],         tone: "up" },
      { label: "Paying customers",  value: "42",    target: "→ 120",    count: { to: 42 },                                          series: [6, 9, 14, 20, 27, 33, 38, 42],                 tone: "up" },
      { label: "Net revenue ret.",  value: "131%",  target: "≥ 120%",   count: { to: 131, suffix: "%" },                            series: [108, 112, 118, 121, 125, 128, 130, 131],       tone: "up" },
      { label: "MoM growth",        value: "22%",   target: "≥ 15%",    count: { to: 22, suffix: "%" },                             series: [14, 16, 18, 19, 20, 21, 22, 22],               tone: "up" },
      { label: "Gross margin",      value: "82%",   target: "→ 85%",    count: { to: 82, suffix: "%" },                             series: [74, 76, 77, 78, 79, 80, 81, 82],               tone: "up" },
      { label: "Logo retention",    value: "98%",   target: "≥ 95%",    count: { to: 98, suffix: "%" },                             series: [94, 95, 96, 96, 97, 97, 98, 98],               tone: "up" },
      { label: "CAC payback (mo)",  value: "11",    target: "→ 8",      count: { to: 11 },                                          series: [18, 16, 15, 14, 13, 12, 11, 11],               tone: "up" },
      { label: "Pipeline",          value: "$3.1M", target: "→ $6M",    count: { to: 3.1, prefix: "$", suffix: "M", decimals: 1 },  series: [0.8, 1.1, 1.5, 1.9, 2.3, 2.7, 2.9, 3.1],       tone: "up" },
    ],
  },

  // 07 ─────────────────────────────────────────────────────────────────────
  businessModel: {
    title: "Revenue aligned with",
    titleAccent: "our customers'.",
    subtitle:
      "We make money when our customers bill more. A predictable base plus a take-rate that grows with their volume — the same model we sell.",
    streams: [
      { label: "Platform fee",     body: "Flat monthly subscription by company stage — a predictable revenue base." },
      { label: "Usage take-rate",  body: "0.5% of billed volume processed through Cadence; we grow as our customers grow." },
      { label: "Premium modules",  body: "Rev rec, multi-entity and SSO sold as add-ons to larger accounts." },
    ],
    unitEconomics: [
      { label: "ACV",          value: "$10K",  count: { to: 10, prefix: "$", suffix: "K" } },
      { label: "CAC payback",  value: "11 mo", count: { to: 11, suffix: " mo" } },
      { label: "LTV : CAC",    value: "5.2×",  count: { to: 5.2, suffix: "×", decimals: 1 } },
      { label: "Gross margin", value: "82%",   count: { to: 82, suffix: "%" } },
    ],
    note: "Net revenue retention above 130% means the average account more than doubles over three years — growth compounds without new acquisition cost.",
  },

  // 08 ─────────────────────────────────────────────────────────────────────
  competition: {
    title: "Everyone meters.",
    titleAccent: "No one closes the loop.",
    subtitle:
      "Incumbents bolt metering onto subscription billing; point tools meter but stop short of the invoice. Cadence is the only one warehouse-native end to end.",
    players: [
      { name: "Cadence",        x: 0.64, y: 0.56, size: 26, self: true },
      { name: "Stripe Billing", x: 0.86, y: 0.70, size: 32 },
      { name: "Metronome",      x: 0.52, y: 0.74, size: 18 },
      { name: "Orb",            x: 0.46, y: 0.46, size: 14 },
      { name: "Chargebee",      x: 0.28, y: 0.40, size: 22 },
      { name: "Lago",           x: 0.38, y: 0.22, size: 12 },
    ],
    axisXLeft: "← Point tool",
    axisXRight: "Platform →",
    axisYTop: "Enterprise",
    axisYBottom: "Self-serve",
    edges: [
      "Metering and invoicing in one pipeline — not two systems stitched together.",
      "Warehouse-native, so finance trusts the numbers without a reconciliation step.",
      "Built for usage pricing from the first event, not retrofitted onto subscriptions.",
    ],
  },

  // 09 ─────────────────────────────────────────────────────────────────────
  team: {
    title: "The team to",
    titleAccent: "build the rails.",
    subtitle:
      "We've shipped metered billing at scale before — and felt this exact pain from the inside.",
    members: [
      { name: "Ava Restrepo", role: "Co-founder & CEO", bio: "Ex-Stripe billing PM. Shipped metered pricing to 10,000+ businesses." },
      { name: "Daniel Cho",   role: "Co-founder & CTO", bio: "Built the usage ledger at Datadog. Owns our warehouse-native engine." },
      { name: "Priya Nair",   role: "Head of GTM",      bio: "Scaled Segment's self-serve motion from $1M to $30M ARR." },
      { name: "Marcus Webb",  role: "Founding Engineer", bio: "Early Plaid infrastructure; treats 99.99% uptime as religion." },
    ],
    note: "Advised by the former CFO of Twilio and two design partners now in production.",
  },

  // 10 ─────────────────────────────────────────────────────────────────────
  roadmap: {
    title: "Four quarters to",
    titleAccent: "Series-A ready.",
    subtitle:
      "Three lanes — product, go-to-market, foundation. Nothing on this chart that doesn't move us toward $1.2M ARR and a clean metrics story.",
    columns: ["Q3 ·26", "Q4 ·26", "Q1 ·27", "Q2 ·27"],
    lanes: [
      { roman: "I",   name: "Product" },
      { roman: "II",  name: "Go-to-market" },
      { roman: "III", name: "Foundation" },
    ],
    bars: [
      { laneRoman: "I",   label: "Warehouse sync GA",   start: 0,   span: 1.5, tone: "committed" },
      { laneRoman: "I",   label: "Pricing studio v2",   start: 1.5, span: 1.5, tone: "in-flight" },
      { laneRoman: "I",   label: "Multi-entity billing", start: 2.5, span: 1.5, tone: "exploratory" },
      { laneRoman: "II",  label: "First 2 SDRs",        start: 0,   span: 1,   tone: "committed" },
      { laneRoman: "II",  label: "Self-serve launch",   start: 1,   span: 2,   tone: "in-flight" },
      { laneRoman: "II",  label: "Partner channel",     start: 2.5, span: 1.5, tone: "exploratory" },
      { laneRoman: "III", label: "SOC 2 Type II",       start: 0,   span: 1.5, tone: "committed" },
      { laneRoman: "III", label: "ERP integrations",    start: 1,   span: 2,   tone: "in-flight" },
      { laneRoman: "III", label: "EU data residency",   start: 3,   span: 1,   tone: "exploratory" },
    ],
  },

  // 11 ─────────────────────────────────────────────────────────────────────
  ask: {
    title: "Raising $3.5M",
    titleAccent: "to own the wedge.",
    subtitle:
      "$3.5M on a $18M cap. Eighteen months of runway to triple ARR and reach a Series-A-ready metrics profile.",
    raiseAmount: "$3.5M",
    raiseCount: { to: 3.5, prefix: "$", suffix: "M", decimals: 1 },
    useOfFunds: [
      { label: "Engineering",   pct: 45, color: "bg-terracotta-300" },
      { label: "Go-to-market",  pct: 30, color: "bg-ink/80" },
      { label: "Infrastructure", pct: 15, color: "bg-ink/40" },
      { label: "G&A",           pct: 10, color: "bg-ink/20" },
    ],
    asks: [
      { n: "01", title: "Lead our $3.5M seed.", body: "Eighteen-month runway to $1.2M ARR and a Series-A-ready metrics profile." },
      { n: "02", title: "Open doors to usage-based founders.", body: "Warm intros to Series-A B2B teams rebuilding billing are our fastest channel." },
      { n: "03", title: "Join the design-partner cohort.", body: "Two slots left for the partners shaping our ASC 606 revenue-recognition module." },
    ],
    closingNote: "Thank you · ava@cadence.io",
  },
};
