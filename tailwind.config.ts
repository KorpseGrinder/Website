import type { Config } from "tailwindcss";

/**
 * Brand tokens are the single source of truth for Envirya's palette.
 * They mirror the CSS custom properties defined in app/globals.css.
 * To re-brand with the exact envirya.in values, edit BOTH this block
 * and the :root block in globals.css.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          DEFAULT: "rgb(var(--indigo) / <alpha-value>)",
          deep: "rgb(var(--indigo-deep) / <alpha-value>)",
          card: "rgb(var(--indigo-card) / <alpha-value>)",
          hi: "rgb(var(--indigo-hi) / <alpha-value>)",
        },
        brand: {
          green: "rgb(var(--green) / <alpha-value>)",
          "green-deep": "rgb(var(--green-deep) / <alpha-value>)",
          ink: "rgb(var(--ink) / <alpha-value>)",
          muted: "rgb(var(--muted) / <alpha-value>)",
        },
        paper: "rgb(var(--paper) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(87,193,95,0.35), 0 20px 60px -20px rgba(87,193,95,0.45)",
        card: "0 24px 60px -24px rgba(10,8,48,0.55)",
      },
      backgroundImage: {
        "indigo-radial":
          "radial-gradient(120% 120% at 50% 0%, rgb(var(--indigo-hi)) 0%, rgb(var(--indigo)) 45%, rgb(var(--indigo-deep)) 100%)",
        "green-line":
          "linear-gradient(90deg, transparent, rgb(var(--green)), transparent)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.85)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        float: "float 7s ease-in-out infinite",
        "pulse-ring": "pulse-ring 3s ease-out infinite",
        shimmer: "shimmer 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
