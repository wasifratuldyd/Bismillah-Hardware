import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0F2440",
          950: "#081426",
          900: "#0F2440",
          800: "#17345A",
          700: "#1E4678",
          600: "#2B5B96",
          100: "#E8EEF6",
          50: "#F4F7FB",
        },
        brand: {
          orange: "#F97316",
          orangeHover: "#EA580C",
          orangeDark: "#C2410C",
          orangeSoft: "#FFF7ED",
          gray: "#F4F6F8",
          surface: "#F8FAFC",
        },
        charcoal: {
          900: "#1E293B",
          800: "#273549",
          700: "#334155",
          600: "#475569",
          500: "#64748B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-barlow)", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.35s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
