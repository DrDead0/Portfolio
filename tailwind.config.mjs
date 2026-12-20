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
        paper: "#f6f3ef",
        "paper-bright": "#f9f9f6",
        "paper-card": "#fffdf9",
        "paper-panel": "#f1ede4",
        ink: "#1e2d4a",
        "ink-bg": "#11120f",
        "ink-soft": "#3b3a34",
        muted: "#69665f",
        line: "#dedbd2",
        "line-strong": "#bbb5a8",
        accent: "#b85a1f",
        ochre: "#9a6f06",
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
