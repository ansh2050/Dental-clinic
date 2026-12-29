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
        brand: {
          DEFAULT: "#1B4F91",
          dark: "#0F2952",
          light: "#EAF1FA",
          accent: "#0EA5C6",
        },
        surface: "#F4F7FB",
        ink: {
          DEFAULT: "#0F172A",
          muted: "#475569",
          subtle: "#64748B",
        },
        whatsapp: {
          DEFAULT: "#15803D",
          dark: "#166534",
          light: "#F0FDF4",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 16px -4px rgba(15, 41, 82, 0.08), 0 1px 4px -1px rgba(15, 41, 82, 0.04)",
        float: "0 12px 32px -8px rgba(15, 41, 82, 0.16), 0 4px 12px -2px rgba(15, 41, 82, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
