import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark:    "#0F1117",
          darker:  "#080A0E",
          orange:  "#FF6B2B",
          gold:    "#F5A623",
          cream:   "#F5F0E8",
          gray:    "#1A1D27",
          muted:   "#6B7280",
          border:  "#252836",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        heading: ["Sora", "Inter", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(135deg, #0F1117 0%, #1A1D27 50%, #0F1117 100%)",
        "orange-gradient": "linear-gradient(135deg, #FF6B2B 0%, #F5A623 100%)",
        "card-gradient": "linear-gradient(135deg, #1A1D27 0%, #252836 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
