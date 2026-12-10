import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fbf6f0",
          100: "#f5ebdd",
          200: "#ead3ba",
          300: "#dfbb94",
          400: "#d39c6b",
          500: "#c87d42",
          600: "#b56233",
          700: "#964b2c",
          800: "#7a3e29",
          900: "#643424",
          950: "#361911",
        },
      },
    },
  },
  plugins: [],
};

export default config;
