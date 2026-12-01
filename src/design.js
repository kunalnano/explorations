// Shared design tokens: Smoked Obsidian & Alabaster Pearl Liquid Glass + 66% Concentric Squircles.
// Preserves all C, F, L, R, SHADOW, T, pill, textLink, and wordmark exports consumed by visual essays
// while binding dynamic surface colors to CSS custom properties for seamless Dark/Light switching.

export const C = {
  bg: "var(--bg)",
  surface: "var(--lg-shell)",
  bgSoft: "var(--tray)",
  tray: "var(--tray)",
  trayHover: "var(--tray-hover)",
  bgFooter: "var(--lg-shell)",
  bgInk: "#12141a",
  bgDarkCanvas: "#07080a",
  bgDarkTray: "#101218",
  ink: "var(--ink)",
  inkSoft: "var(--ink-soft)",
  inkMute: "var(--muted)",
  darkInk: "#f3f4f6",
  darkInkMute: "#a3a9b6",
  rule: "var(--line)",
  line: "var(--line)",
  ruleStrong: "var(--edge)",
  controlBorder: "var(--control-edge)",
  controlBorderHover: "var(--ink)",
  darkRule: "rgba(255, 255, 255, 0.12)",
  darkControlBorder: "rgba(255, 255, 255, 0.32)",
  blue: "#0071e3",
  blueHover: "#0077ed",
  darkBlue: "#6cb8ff",
  link: "var(--link)",
  tint: "rgba(41, 151, 255, 0.12)",
  tintSolid: "#142238",
  accent: "#c9a84c", // amber accent preserved for dark visual essays
  live: "var(--green)",
  darkLive: "#76ba90",
  red: "var(--red)",
  amber: "var(--amber)",
};

export const F = {
  display: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "IBM Plex Sans", "Helvetica Neue", Arial, sans-serif',
  text: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "IBM Plex Sans", "Helvetica Neue", Arial, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", ui-monospace, "Cascadia Code", Menlo, Consolas, monospace',
};

export const R = {
  xs: { borderRadius: "calc(var(--radius-xs) * var(--sq-mult))", cornerShape: "var(--sq-shape)" },
  sm: { borderRadius: "calc(var(--radius-sm) * var(--sq-mult))", cornerShape: "var(--sq-shape)" },
  md: { borderRadius: "calc(var(--radius-md) * var(--sq-mult))", cornerShape: "var(--sq-shape)" },
  lg: { borderRadius: "calc(var(--radius-lg) * var(--sq-mult))", cornerShape: "var(--sq-shape)" },
  xl: { borderRadius: "calc(var(--radius-xl) * var(--sq-mult))", cornerShape: "var(--sq-shape)" },
  pill: { borderRadius: "var(--radius-pill)", cornerShape: "round" },
};

export const SHADOW = {
  shell: "var(--shadow-shell)",
  hover: "0 18px 42px rgba(0, 0, 0, 0.28)",
  dark: "0 24px 60px rgba(0, 0, 0, 0.65)",
};

export const L = {
  max: 1280,
  gutter: "clamp(12px, 2.4vw, 24px)",
  section: "clamp(48px, 6vw, 84px)",
  shellPad: "36px",
  shellGap: "20px",
  navH: 76,
};

export const T = {
  h1: {
    fontFamily: F.display,
    fontWeight: 700,
    fontSize: 64,
    lineHeight: 1.02,
    letterSpacing: "-0.04em",
    color: C.ink,
    margin: 0,
  },
  h2: {
    fontFamily: F.display,
    fontWeight: 700,
    fontSize: 38,
    lineHeight: 1.08,
    letterSpacing: "-0.032em",
    color: C.ink,
    margin: 0,
  },
  h3: {
    fontFamily: F.display,
    fontWeight: 700,
    fontSize: 22,
    lineHeight: 1.18,
    letterSpacing: "-0.022em",
    color: C.ink,
    margin: 0,
  },
  lede: {
    fontFamily: F.text,
    fontWeight: 400,
    fontSize: 19,
    lineHeight: 1.56,
    letterSpacing: "-0.01em",
    color: C.inkSoft,
    margin: 0,
  },
  body: {
    fontFamily: F.text,
    fontSize: 16.5,
    lineHeight: 1.6,
    letterSpacing: "-0.008em",
    color: C.inkSoft,
    margin: 0,
  },
  small: {
    fontFamily: F.text,
    fontSize: 15,
    lineHeight: 1.56,
    letterSpacing: "-0.006em",
    color: C.inkSoft,
    margin: 0,
  },
  eyebrow: {
    fontFamily: F.mono,
    fontSize: 12,
    lineHeight: 1.4,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: C.inkMute,
    fontWeight: 500,
    margin: 0,
  },
  meta: {
    fontFamily: F.text,
    fontSize: 13,
    lineHeight: 1.45,
    letterSpacing: "-0.004em",
    color: C.inkMute,
    fontWeight: 500,
    margin: 0,
  },
};

const buttonBase = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  minHeight: 48,
  padding: "0 22px",
  ...R.pill,
  fontFamily: F.text,
  fontSize: 15,
  fontWeight: 600,
  letterSpacing: "-0.01em",
  cursor: "pointer",
  textDecoration: "none",
};

export const pill = {
  filled: {
    ...buttonBase,
    background: "var(--cta-bg)",
    color: "var(--cta-ink)",
    border: "1px solid transparent",
  },
  ghost: {
    ...buttonBase,
    background: C.tray,
    color: C.ink,
    border: `1px solid ${C.ruleStrong}`,
  },
  darkGhost: {
    ...buttonBase,
    background: "rgba(255, 255, 255, 0.10)",
    color: C.darkInk,
    border: `1px solid ${C.darkControlBorder}`,
  },
};

export const textLink = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  minHeight: 44,
  background: "none",
  border: "none",
  padding: 0,
  fontFamily: F.text,
  fontSize: 15.5,
  fontWeight: 600,
  letterSpacing: "-0.01em",
  color: C.link,
  cursor: "pointer",
  textDecoration: "none",
};

export const wordmark = {
  fontFamily: F.display,
  fontWeight: 700,
  fontSize: 17,
  letterSpacing: "-0.028em",
  color: C.ink,
  textDecoration: "none",
  flexShrink: 0,
  whiteSpace: "nowrap",
  display: "inline-flex",
  alignItems: "center",
  minHeight: 44,
};
