export const DESIGN_TOKENS = {
  // Colors — extracted from bhumi.ngo live inspection
  colors: {
    // Brand
    primary: "#75ac39",      // primary green
    primaryLight: "#e6f2d9", // light green background tint
    accent: "#ff9f1c",       // orange accent
    accentLight: "#ffe4c2",  // light orange background tint
    cream: "#fffcf6",        // off-white section background

    // Neutral
    black: "#000000",
    white: "#ffffff",
    link: "#0099ff",

    // Semantic
    background: "#ffffff",
    foreground: "#000000",
    muted: "#636363",
    border: "#e5e5e5",
  },

  // Typography — extracted from live site
  fontFamily: {
    heading: ["Bricolage Grotesque", "Inter Display", "sans-serif"],
    body: ["Inter", "sans-serif"],
    ui: ["Geist", "sans-serif"],
    mono: ["Geist Mono", "monospace"],
    serif: ["Instrument Serif", "serif"],
  },

  fontSize: {
    xs: "11px",
    sm: "12px",
    base: "14px",
    lg: "16px",
    xl: "18px",
    "2xl": "20px",
    "3xl": "22px",
    "4xl": "26px",
    "5xl": "28px",
    "6xl": "32px",
    "7xl": "40px",
    "8xl": "48px",
    "9xl": "56px",
    "10xl": "72px",
  },

  fontWeight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  lineHeight: {
    tight: "1em",
    snug: "1.2em",
    normal: "1.3em",
    relaxed: "1.5em",
    loose: "1.7em",
  },

  letterSpacing: {
    tight: "-0.05em",
    tighter: "-0.03em",
    normal: "0",
    wide: "0.01em",
  },

  // Border radius
  borderRadius: {
    none: "0px",
    sm: "8px",
    md: "10px",
    lg: "12px",
    xl: "40px",
    full: "1000px",
  },

  // Spacing / section padding
  spacing: {
    section: "96px",        // ~6rem vertical section padding
    sectionSm: "64px",      // ~4rem
    sectionLg: "128px",     // ~8rem
    gapSm: "16px",
    gapMd: "24px",
    gapLg: "40px",
    gapXl: "64px",
  },

  // Container max-widths
  container: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1200px",
    full: "100%",
  },

  // Breakpoints (Tailwind-compatible)
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },

  // Image aspect ratios
  aspectRatio: {
    square: "1 / 1",
    "4:3": "4 / 3",
    "3:2": "3 / 2",
    "16:9": "16 / 9",
    hero: "16 / 9",
    portrait: "4 / 5",
  },
} as const;

export type DesignTokens = typeof DESIGN_TOKENS;

export const cn = (...classes: (string | undefined | null | false)[]): string =>
  classes.filter(Boolean).join(" ");
