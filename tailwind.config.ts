import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#171717",
        paper: "#fcfaf4",
        sand: "#f3ecdf",
        peach: "#ffb88c",
        coral: "#ff7a59",
        gold: "#f3c969",
        mint: "#b5e4ca",
        sky: "#c7ddff"
      },
      boxShadow: {
        card: "0 20px 60px rgba(23, 23, 23, 0.08)",
        glow: "0 24px 80px rgba(255, 122, 89, 0.18)"
      },
      borderRadius: {
        xl2: "1.5rem"
      },
      fontFamily: {
        sans: ["Instrument Sans", "Avenir Next", "Segoe UI", "Helvetica Neue", "sans-serif"],
        display: ["Satoshi", "Avenir Next", "Segoe UI", "sans-serif"]
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(23,23,23,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(23,23,23,0.06) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
