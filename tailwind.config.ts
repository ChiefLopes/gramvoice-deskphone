import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  // Themes follow the device by default (the `prefers-color-scheme` block in
  // globals.css drives the tokens). These selectors exist so a `dark:`
  // variant can still be written for the cases a token cannot express —
  // swapping an image source, say — and so a future explicit toggle
  // (`data-theme="dark"` on <html>) works without touching call sites.
  darkMode: ["variant", [
    "@media (prefers-color-scheme: dark) { &:where(:root:not([data-theme=light]) *, :root:not([data-theme=light])) }",
    "&:where(:root[data-theme=dark] *, :root[data-theme=dark])",
    "&:where([data-surface=dark] *, [data-surface=dark])",
  ]],
  theme: {
    extend: {
      colors: {
        // Semantic tokens — see the header comment in app/globals.css for how
        // the light/dark/always-dark values are resolved. Using the
        // `<alpha-value>` form keeps Tailwind's opacity modifiers working, so
        // `text-fg/70` is a valid (and very common) utility here.
        surface: {
          DEFAULT: "rgb(var(--surface) / <alpha-value>)",
          raised: "rgb(var(--surface-raised) / <alpha-value>)",
          sunken: "rgb(var(--surface-sunken) / <alpha-value>)",
          elevated: "rgb(var(--surface-elevated) / <alpha-value>)",
        },
        fg: {
          DEFAULT: "rgb(var(--fg) / <alpha-value>)",
          muted: "rgb(var(--fg-muted) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          success: "rgb(var(--accent-success) / <alpha-value>)",
          info: "rgb(var(--accent-info) / <alpha-value>)",
          forest: "rgb(var(--accent-forest) / <alpha-value>)",
          plum: "rgb(var(--accent-plum) / <alpha-value>)",
        },
        line: {
          DEFAULT: "rgb(var(--line) / <alpha-value>)",
          strong: "rgb(var(--line-strong) / <alpha-value>)",
        },
        brand: {
          DEFAULT: "#FF9C4B",
          50: "#FFF8F0",
          100: "#FFECD9",
          200: "#FFD4A8",
          300: "#FFBC77",
          400: "#FF9C4B",
          500: "#E88A3F",
          600: "#D17833",
          700: "#A85F28",
          800: "#7F471D",
          900: "#562F12",
          // Soft highlight for dark surfaces — #FF9C4B at ~10% opacity, the
          // house tint for selected/active states, subtle fills and icon
          // wells. Prefer this over ad hoc bg-brand/10 so every highlight in
          // the app resolves to the exact same value.
          soft: "#FF9C4B1A",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        // Theme-dependent: a 40%-black card shadow is right on near-black but
        // reads as a bruise on white, so the actual values live in
        // globals.css and flip with the theme. The brand glows are the same
        // in both — orange on white still glows.
        card: "var(--shadow-card)",
        glow: "0 20px 60px -15px rgba(255, 156, 75, 0.4)",
        "glow-sm": "0 10px 30px -10px rgba(255, 156, 75, 0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
