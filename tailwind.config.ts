import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#ffffff",
        foreground: "#0f172a",
        brand: {
          100: "#E0FFFF",
          200: "#B3FFFF",
          300: "#80FFFF",
          400: "#4DFFFF",
          500: "#00FFFF",
          600: "#00CCCC",
          700: "#009999",
          cyan: "#00FFFF",
          pink: "#FF80FF",
          light: "#E0FFFF",
          dark: "#070A15",
          surface: "#0F142A",
          border: "#1E2640",
        }
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(to right, #00FFFF, #FF80FF)',
        'gradient-dark': 'linear-gradient(to bottom, #070A15, #0F142A)',
      },
      animation: {
        "fade-in-up": "fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        'glow-pulse': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          '0%': { boxShadow: '0 0 10px rgba(0, 255, 255, 0.2)' },
          '100%': { boxShadow: '0 0 25px rgba(0, 255, 255, 0.6)' },
        }
      },
      boxShadow: {
        "soft-card": "0 4px 20px -2px rgba(0, 0, 0, 0.05)",
        "soft-card-hover": "0 12px 30px -4px rgba(0, 0, 0, 0.08)",
      }
    },
  },
  plugins: [],
};
export default config;

