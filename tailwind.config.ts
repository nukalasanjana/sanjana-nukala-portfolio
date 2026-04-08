import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans:    ["var(--font-sans)", "sans-serif"],
        mono:    ["var(--font-mono)", "monospace"],
      },
      colors: {
        ink:   "#1A1A1A",
        cream: "#F5F0EB",
        clay:  "#C85B2E",
        sage:  "#4A6741",
        blush: "#D4A5A0",
        sand:  "#E8D5C8",
        slate: "#2C3E50",
      },
    },
  },
  plugins: [],
};

export default config;
