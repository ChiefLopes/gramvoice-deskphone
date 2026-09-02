import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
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
      },
      boxShadow: {
        card: "0 4px 12px rgba(0,0,0,0.4), 0 2px 4px rgba(255, 156, 75, 0.1)",
        glow: "0 20px 60px -15px rgba(255, 156, 75, 0.4)",
        "glow-sm": "0 10px 30px -10px rgba(255, 156, 75, 0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
