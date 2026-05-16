import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["DM Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        ink: {
          950: "#070710",
          900: "#0A0A0F",
          800: "#12121A",
          700: "#1A1A2E",
        },
        gold: {
          300: "#F5E6A3",
          400: "#ECC94B",
          500: "#D4A017",
          600: "#B8860B",
        },
        jade: {
          400: "#4ECDC4",
          500: "#26A69A",
          600: "#1D8A82",
        },
        cream: {
          50: "#FDFAF5",
          100: "#F9F5EC",
          200: "#F0E9D8",
        },
      },
    },
  },
  plugins: [],
};
export default config;
