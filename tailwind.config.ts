import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07110f",
          900: "#0a1714",
          850: "#0d1d19",
          800: "#11231e",
          700: "#19332b",
        },
        emerald: {
          300: "#83f2bd",
          400: "#4de09d",
          500: "#19c77a",
          600: "#10a965",
        },
      },
      boxShadow: {
        glow: "0 0 48px rgba(25, 199, 122, 0.13)",
        panel: "0 24px 70px rgba(0, 0, 0, 0.2)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
