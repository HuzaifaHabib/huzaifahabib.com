import type { Config } from "tailwindcss";

/**
 * Tokens are declared as CSS variables in globals.css (:root and [data-theme="dark"]).
 * Tailwind reads them here so utilities stay theme-aware. Never hardcode a colour or
 * font size that should be a token.
 */
const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Theme-aware semantic surfaces (remap in dark)
        bg: "var(--bg)",
        fg: "var(--fg)",
        body: "var(--body)",
        muted: "var(--muted)",
        line: "var(--line)",
        surface: "var(--surface)",
        "surface-line": "var(--surface-line)",
        // Accent (constant across themes)
        accent: "var(--accent)",
        "accent-strong": "var(--accent-strong)",
        "accent-hover": "var(--accent-hover)",
        "accent-bright": "var(--accent-bright)",
        success: "var(--success)",
        error: "var(--error)",
        // Ink-band tokens — the intentionally-dark full-bleed surfaces (constant)
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        "ink-3": "var(--ink-3)",
        "ink-line": "var(--ink-line)",
        "ink-border": "var(--ink-border)",
        "on-ink": "var(--on-ink)",
        "on-ink-muted": "var(--on-ink-muted)",
        "on-ink-dim": "var(--on-ink-dim)",
        "on-ink-faint": "var(--on-ink-faint)",
        "on-accent": "var(--on-accent)",
        "on-accent-muted": "var(--on-accent-muted)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        // Sharp language: 4 chips/buttons, 8 cards/bands, 14 chat widget only
        sm: "4px",
        DEFAULT: "8px",
        card: "8px",
        widget: "14px",
      },
      maxWidth: {
        site: "1360px",
      },
      boxShadow: {
        hover: "0 16px 48px rgba(20,24,31,0.10)",
        lift: "0 24px 64px rgba(20,24,31,0.28)",
        widget: "0 32px 80px rgba(20,24,31,0.22), 0 4px 12px rgba(20,24,31,0.08)",
      },
      letterSpacing: {
        eyebrow: "0.14em",
      },
      screens: {
        // Design collapses nav / switches layout around 900px
        nav: "900px",
      },
      keyframes: {
        heroRise: {
          from: { opacity: "0", transform: "translateY(26px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        nodeLight: {
          "0%, 100%": { borderColor: "var(--ink-line)", boxShadow: "0 0 0 0 rgba(255,122,71,0)" },
          "8%": { borderColor: "var(--accent-bright)", boxShadow: "0 0 24px 0 rgba(255,122,71,0.4)" },
          "22%": { borderColor: "var(--ink-line)", boxShadow: "0 0 0 0 rgba(255,122,71,0)" },
        },
        packetMove: {
          "0%": { left: "0%", opacity: "0" },
          "12%": { opacity: "1" },
          "88%": { opacity: "1" },
          "100%": { left: "calc(100% - 7px)", opacity: "0" },
        },
        protoFlicker: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.75" },
        },
        typingBounce: {
          "0%, 60%, 100%": { transform: "translateY(0)", opacity: "0.5" },
          "30%": { transform: "translateY(-4px)", opacity: "1" },
        },
        msgIn: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        statusBlink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
      animation: {
        heroRise: "heroRise 0.7s ease both",
        nodeLight: "nodeLight 4.8s ease infinite",
        packetMove: "packetMove 4.8s linear infinite",
        protoFlicker: "protoFlicker 3s ease infinite",
        typingBounce: "typingBounce 1s infinite",
        msgIn: "msgIn 0.3s ease both",
        statusBlink: "statusBlink 2s ease infinite",
      },
    },
  },
  plugins: [],
};

export default config;
