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
        background: "var(--background)",
        foreground: "var(--foreground)",
        cyber: {
          950: "#020617",
          900: "#0b0f19",
          800: "#111827",
          700: "#1f2937",
          cyan: "#06b6d4",
          blue: "#3b82f6",
          purple: "#a855f7",
          silver: "#94a3b8",
          metallic: "#cbd5e1"
        }
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "float-medium": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow-pulse": "glow 3s ease-in-out infinite",
        "border-glow": "border-glow 4s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-15px) rotate(1deg)" },
        },
        glow: {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
        "border-glow": {
          "0%, 100%": { "border-color": "rgba(6, 182, 212, 0.2)", "box-shadow": "0 0 10px rgba(6, 182, 212, 0.1)" },
          "50%": { "border-color": "rgba(59, 130, 246, 0.6)", "box-shadow": "0 0 20px rgba(59, 130, 246, 0.3)" },
        }
      },
      backgroundImage: {
        "radial-dark": "radial-gradient(circle at 50% 50%, #0b0f19 0%, #020617 100%)",
        "glow-gradient": "radial-gradient(circle at center, var(--tw-gradient-stops))",
      },
      boxShadow: {
        "cyan-glow": "0 0 20px rgba(6, 182, 212, 0.15)",
        "blue-glow": "0 0 20px rgba(59, 130, 246, 0.15)",
        "neon-border": "0 0 1px 1px rgba(255, 255, 255, 0.1), 0 0 15px rgba(6, 182, 212, 0.2)",
        "glass-inner": "inset 0 1px 1px 0 rgba(255, 255, 255, 0.05)",
      }
    },
  },
  plugins: [],
};
export default config;
