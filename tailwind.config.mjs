/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper-rgb) / <alpha-value>)",
        "paper-bright": "rgb(var(--paper-bright-rgb) / <alpha-value>)",
        "paper-card": "rgb(var(--paper-card-rgb) / <alpha-value>)",
        "paper-panel": "rgb(var(--paper-panel-rgb) / <alpha-value>)",
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
        "on-ink": "rgb(var(--on-ink-rgb) / <alpha-value>)",
        "ink-bg": "#11120f",
        "ink-soft": "rgb(var(--ink-soft-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
        line: "rgb(var(--line-rgb) / <alpha-value>)",
        "line-strong": "rgb(var(--line-strong-rgb) / <alpha-value>)",
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        ochre: "rgb(var(--ochre-rgb) / <alpha-value>)",
        "brand-mint": "#2effd1",
        "aud-mint": "#a6d9c4",
        "aud-mint-deep": "#5fae93",
        "aud-coral": "#ea9475",
        "aud-coral-ink": "#9a3f22",
        "aud-butter": "#ecd58f",
        "aud-butter-deep": "#c9a436",
        "aud-sky": "#a9d0e8",
        "aud-lilac": "#b3bef0",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        wordmark: ["var(--font-wordmark)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
