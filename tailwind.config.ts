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
          // Primary palette
          DEFAULT: "#FB6E21", // main orange
          50: "#FFF4EC",
          100: "#FFE6D5",
          200: "#FFC9AA",
          300: "#FF9C4B", // light orange accent
          400: "#FB6E21", // primary
          500: "#F05E0A",
          600: "#D14E00",
          700: "#A63E00",
          800: "#7A2E00",
          900: "#4D1C00",
        },
        white: "#FFFFFF",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(251, 110, 33, 0.08), 0 4px 16px rgba(0,0,0,0.06)",
        glow: "0 20px 60px -15px rgba(251, 110, 33, 0.35)",
        "glow-sm": "0 10px 30px -10px rgba(251, 110, 33, 0.3)",
      },
    },
  },
  plugins: [],
};
export default config;
