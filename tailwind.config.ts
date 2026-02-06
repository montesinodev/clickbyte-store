import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07091A",
          900: "#0B0D24",
          850: "#0F1333",
          800: "#151A44",
          700: "#232857",
        },
        neon: {
          pink: "#FF2BD6",
          purple: "#7A2CFF",
          blue: "#2F6BFF",
          cyan: "#00D4FF",
        },
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(90deg, #FF2BD6 0%, #7A2CFF 50%, #00D4FF 100%)",
      },
      boxShadow: {
        glow: "0 0 24px rgba(255,43,214,.2), 0 0 36px rgba(0,212,255,.1)",
      },
    },
  },
  plugins: [],
};

export default config;
