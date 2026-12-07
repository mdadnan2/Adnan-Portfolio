import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-raised": "rgb(var(--surface-raised) / <alpha-value>)",
        ink: {
          DEFAULT: "rgb(var(--on-accent) / <alpha-value>)",
          soft: "rgb(var(--surface-raised) / <alpha-value>)",
          card: "rgb(var(--surface) / <alpha-value>)",
        },
        brand: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          soft: "rgb(var(--accent-strong) / <alpha-value>)",
          deep: "rgb(var(--accent-deep) / <alpha-value>)",
        },
        muted: "rgb(var(--muted) / <alpha-value>)",
        white: "rgb(var(--foreground) / <alpha-value>)",
        zinc: {
          50: "rgb(var(--foreground) / <alpha-value>)",
          100: "rgb(var(--foreground) / <alpha-value>)",
          200: "rgb(var(--body-text) / <alpha-value>)",
          300: "rgb(var(--body-text) / <alpha-value>)",
          400: "rgb(var(--muted) / <alpha-value>)",
          500: "rgb(var(--muted-strong) / <alpha-value>)",
          600: "rgb(var(--muted-strong) / <alpha-value>)",
          700: "rgb(var(--muted-deep) / <alpha-value>)",
          800: "rgb(var(--muted-deep) / <alpha-value>)",
          900: "rgb(var(--foreground) / <alpha-value>)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        display: ["ui-serif", "Georgia", "Cambria", "Times New Roman", "Times", "serif"],
      },
      maxWidth: {
        content: "100rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-in": "fade-in 0.6s ease-out both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
