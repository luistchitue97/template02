import { SLIDE_DEFAULTS } from "./slides-defaults";

export const STORAGE_KEY = "template-05.customize.v2";

// ── THEME ─────────────────────────────────────────────────────────────────

export type DisplayFontId = "spaceGrotesk" | "sora" | "archivo";
export type SansFontId = "inter" | "plex" | "manrope";
export type BackgroundToneId = "graphite" | "obsidian" | "slate" | "paper";

export type ThemeConfig = {
  accentRgb: string;
  backgroundTone: BackgroundToneId;
  displayFont: DisplayFontId;
  sansFont: SansFontId;
};

// ── TYPOGRAPHY (per-category text scale multipliers) ──────────────────────

export type TypographyConfig = {
  /** Hero / cover-page headlines (60+ px baseline). */
  scaleDisplay: number;
  /** Slide titles and h2-style headings. */
  scaleTitle: number;
  /** Lead paragraphs, slide subtitles. */
  scaleSubtitle: number;
  /** Body copy, paragraphs, list items. */
  scaleBody: number;
  /** Small uppercase eyebrows, tags, micro-labels. */
  scaleLabel: number;
};

export const DEFAULT_TYPOGRAPHY: TypographyConfig = {
  scaleDisplay: 1,
  scaleTitle: 1,
  scaleSubtitle: 1,
  scaleBody: 1,
  scaleLabel: 1,
};

export const TYPOGRAPHY_BOUNDS = { min: 0.7, max: 1.6, step: 0.05 } as const;

// ── IDENTITY (Cover + Ask callback) ───────────────────────────────────────

export type IdentityConfig = {
  companyName: string;
  oneLiner: string;
  stage: string;
  roundSize: string;
  valuationCap: string;
  presenter: string;
  presenterRole: string;
  date: string;
  contact: string;
  location: string;
  heroLineA: string;
  heroLineB: string;
};

// ── SHARED PRIMITIVES ─────────────────────────────────────────────────────

export type CountSpec = {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

export type Tone = "up" | "down" | "neutral";
export type BarTone = "committed" | "in-flight" | "exploratory";

// ── PER-SLIDE TYPES ───────────────────────────────────────────────────────

// 02 · Problem
export type PainPoint = { heading: string; body: string };
export type Problem = {
  title: string;
  titleAccent?: string;
  subtitle: string;
  points: PainPoint[];
  stat: { count: CountSpec; label: string };
};

// 03 · Solution
export type SolutionStep = { roman: string; name: string; promise: string; body: string };
export type Solution = {
  title: string;
  titleAccent?: string;
  subtitle: string;
  steps: SolutionStep[];
};

// 04 · Market (TAM / SAM / SOM)
export type MarketSegment = {
  key: string;
  label: string;
  count: CountSpec;
  pct: number; // bar width relative to TAM (0..100)
  body: string;
};
export type Market = {
  title: string;
  titleAccent?: string;
  subtitle: string;
  segments: MarketSegment[];
  insight: string;
};

// 05 · Product
export type Feature = { name: string; body: string };
export type Product = {
  title: string;
  titleAccent?: string;
  subtitle: string;
  features: Feature[];
  note: string;
};

// 06 · Traction
export type TractionMetric = {
  label: string;
  value: string;
  target: string;
  count: CountSpec;
  series: number[];
  tone: Tone;
};
export type Traction = { title: string; titleAccent?: string; subtitle: string; metrics: TractionMetric[] };

// 07 · Business Model
export type RevenueStream = { label: string; body: string };
export type UnitEconomic = { label: string; value: string; count: CountSpec };
export type BusinessModel = {
  title: string;
  titleAccent?: string;
  subtitle: string;
  streams: RevenueStream[];
  unitEconomics: UnitEconomic[];
  note: string;
};

// 08 · Competition
export type Player = {
  name: string;
  x: number; // 0..1
  y: number; // 0..1
  size: number;
  self?: boolean;
};
export type Competition = {
  title: string;
  titleAccent?: string;
  subtitle: string;
  players: Player[];
  axisXLeft: string;
  axisXRight: string;
  axisYTop: string;
  axisYBottom: string;
  edges: string[];
};

// 09 · Team
export type Member = { name: string; role: string; bio: string };
export type Team = { title: string; titleAccent?: string; subtitle: string; members: Member[]; note: string };

// 10 · Roadmap
export type Lane = { roman: string; name: string };
export type RoadmapBar = {
  laneRoman: string;
  label: string;
  start: number; // 0..4
  span: number;
  tone: BarTone;
};
export type Roadmap = {
  title: string;
  titleAccent?: string;
  subtitle: string;
  columns: string[]; // exactly 4 column labels
  lanes: Lane[];
  bars: RoadmapBar[];
};

// 11 · Ask
export type FundUse = { label: string; pct: number; color: string };
export type AskItem = { n: string; title: string; body: string };
export type Ask = {
  title: string;
  titleAccent?: string;
  subtitle: string;
  raiseAmount: string;
  raiseCount: CountSpec;
  useOfFunds: FundUse[];
  asks: AskItem[];
  closingNote: string;
};

export type SlidesConfig = {
  problem: Problem;
  solution: Solution;
  market: Market;
  product: Product;
  traction: Traction;
  businessModel: BusinessModel;
  competition: Competition;
  team: Team;
  roadmap: Roadmap;
  ask: Ask;
};

export type CustomizeConfig = {
  theme: ThemeConfig;
  identity: IdentityConfig;
  typography: TypographyConfig;
  slides: SlidesConfig;
};

// ── DEFAULTS ──────────────────────────────────────────────────────────────

export const DEFAULT_CONFIG: CustomizeConfig = {
  theme: {
    accentRgb: "198 242 78", // electric lime
    backgroundTone: "graphite",
    displayFont: "spaceGrotesk",
    sansFont: "inter",
  },
  identity: {
    companyName: "Cadence",
    oneLiner: "Revenue infrastructure for usage-based software.",
    stage: "Seed Round",
    roundSize: "$3.5M",
    valuationCap: "$18M cap",
    presenter: "Ava Restrepo",
    presenterRole: "Co-founder & CEO",
    date: "May 2026",
    contact: "ava@cadence.io",
    location: "San Francisco",
    heroLineA: "Billing that keeps",
    heroLineB: "pace with usage.",
  },
  typography: DEFAULT_TYPOGRAPHY,
  slides: SLIDE_DEFAULTS,
};

// Background tone presets. Keep a dark default (`graphite`) and one light tone
// (`paper`) at minimum so the DeckChrome theme toggle works.
export const BACKGROUND_TONES: Record<
  BackgroundToneId,
  { label: string; bg: string; bg50: string; ink: string }
> = {
  graphite: { label: "Graphite", bg: "14 15 18",    bg50: "23 25 30",    ink: "236 238 233" },
  obsidian: { label: "Obsidian", bg: "8 8 10",      bg50: "18 18 23",    ink: "236 238 233" },
  slate:    { label: "Slate",    bg: "21 26 32",    bg50: "30 36 44",    ink: "230 235 240" },
  paper:    { label: "Paper",    bg: "240 240 235", bg50: "250 250 246", ink: "18 20 24" },
};

export const ACCENT_PRESETS: { id: string; label: string; rgb: string }[] = [
  { id: "lime",    label: "Lime",     rgb: "198 242 78" },
  { id: "electric", label: "Electric", rgb: "84 130 255" },
  { id: "coral",   label: "Coral",    rgb: "255 99 71" },
  { id: "violet",  label: "Violet",   rgb: "139 122 246" },
  { id: "amber",   label: "Amber",    rgb: "245 196 76" },
  { id: "mint",    label: "Mint",     rgb: "64 224 160" },
];

export const DISPLAY_FONTS: Record<DisplayFontId, { label: string; cssVar: string; preview: string }> = {
  spaceGrotesk: { label: "Space Grotesk", cssVar: "var(--font-space-grotesk)", preview: "Techy · geometric" },
  sora:         { label: "Sora",          cssVar: "var(--font-sora)",          preview: "Modern · rounded" },
  archivo:      { label: "Archivo",       cssVar: "var(--font-archivo)",       preview: "Grotesque · sturdy" },
};

export const SANS_FONTS: Record<SansFontId, { label: string; cssVar: string; preview: string }> = {
  inter:   { label: "Inter",         cssVar: "var(--font-inter)",   preview: "Modern · neutral" },
  plex:    { label: "IBM Plex Sans", cssVar: "var(--font-plex)",    preview: "Technical · square" },
  manrope: { label: "Manrope",       cssVar: "var(--font-manrope)", preview: "Geometric · friendly" },
};

// ── STORAGE ───────────────────────────────────────────────────────────────

export function hexToRgbTriplet(hex: string): string | null {
  let h = hex.trim().replace(/^#/, "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) return null;
  const r = Number.parseInt(h.slice(0, 2), 16);
  const g = Number.parseInt(h.slice(2, 4), 16);
  const b = Number.parseInt(h.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

export function rgbTripletToHex(triplet: string): string {
  const parts = triplet.trim().split(/\s+/).map((n) => Number.parseInt(n, 10));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return "#000000";
  return "#" + parts.map((n) => n.toString(16).padStart(2, "0")).join("");
}

export function loadConfig(): CustomizeConfig {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<CustomizeConfig>;
    // Deep-merge defaults so new schema fields don't crash older saved configs.
    return {
      theme: { ...DEFAULT_CONFIG.theme, ...(parsed.theme ?? {}) },
      identity: { ...DEFAULT_CONFIG.identity, ...(parsed.identity ?? {}) },
      typography: { ...DEFAULT_CONFIG.typography, ...(parsed.typography ?? {}) },
      slides: mergeSlides(parsed.slides),
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function mergeSlides(saved: Partial<SlidesConfig> | undefined): SlidesConfig {
  const d = DEFAULT_CONFIG.slides;
  if (!saved) return d;
  return {
    problem:       { ...d.problem,       ...(saved.problem ?? {}) },
    solution:      { ...d.solution,      ...(saved.solution ?? {}) },
    market:        { ...d.market,        ...(saved.market ?? {}) },
    product:       { ...d.product,       ...(saved.product ?? {}) },
    traction:      { ...d.traction,      ...(saved.traction ?? {}) },
    businessModel: { ...d.businessModel, ...(saved.businessModel ?? {}) },
    competition:   { ...d.competition,   ...(saved.competition ?? {}) },
    team:          { ...d.team,          ...(saved.team ?? {}) },
    roadmap:       { ...d.roadmap,       ...(saved.roadmap ?? {}) },
    ask:           { ...d.ask,           ...(saved.ask ?? {}) },
  };
}

export function saveConfig(cfg: CustomizeConfig): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  } catch {
    // ignore quota / privacy mode failures
  }
}
