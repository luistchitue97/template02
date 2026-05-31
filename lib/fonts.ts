import {
  Archivo,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Inter,
  Manrope,
  Sora,
  Space_Grotesk,
} from "next/font/google";

// ── DISPLAY (grotesk) ─────────────────────────────────────────────────────
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  preload: false,
});

export const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  preload: false,
});

// ── SANS ─────────────────────────────────────────────────────────────────
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
  preload: false,
});

export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  preload: false,
});

// ── MONO (fixed — micro-labels, tags, counters) ──────────────────────────
export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const FONT_VARS = [
  spaceGrotesk.variable,
  sora.variable,
  archivo.variable,
  inter.variable,
  plexSans.variable,
  manrope.variable,
  plexMono.variable,
].join(" ");
