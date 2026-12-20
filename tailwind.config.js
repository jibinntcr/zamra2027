/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        zamra: {
          // Adaptive DESIGN.md semantic tokens (support Tailwind /alpha modifiers cleanly)
          bg: "rgb(var(--zamra-bg-rgb) / <alpha-value>)",
          surface: "rgb(var(--zamra-surface-rgb) / <alpha-value>)",
          subtle: "rgb(var(--zamra-surface-subtle-rgb) / <alpha-value>)",
          text: "rgb(var(--zamra-on-surface-rgb) / <alpha-value>)",
          muted: "rgb(var(--zamra-muted-rgb) / <alpha-value>)",
          border: "rgb(var(--zamra-border-rgb) / <alpha-value>)",
          // Brand Gold & Fixed Architectural Anchors
          gold: "#C9A227",
          "gold-hover": "#B8961F",
          "gold-light": "#DFBD4B",
          "gold-pale": "#F3E5B5",
          "gold-deep": "rgb(var(--zamra-accent-deep-rgb) / <alpha-value>)",
          obsidian: "#121212",
          noir: "#181817",
          charcoal: "#1F1E1C",
          walnut: "#282520",
          slate: "#14181F",
          ivory: "rgb(var(--zamra-bg-rgb) / <alpha-value>)",
          parchment: "rgb(var(--zamra-surface-subtle-rgb) / <alpha-value>)",
          sand: "rgb(var(--zamra-border-rgb) / <alpha-value>)",
          ink: "rgb(var(--zamra-on-surface-rgb) / <alpha-value>)"
        }
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "var(--font-malayalam)", "system-ui", "-apple-system", "sans-serif"],
        num: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"]
      },
      borderRadius: {
        card: "16px",
        "card-lg": "20px",
        pill: "999px"
      },
      boxShadow: {
        card: "0 10px 30px -10px rgba(26, 26, 26, 0.06)",
        "card-hover": "0 22px 48px -12px rgba(26, 26, 26, 0.12)",
        glass: "0 16px 48px -10px rgba(0, 0, 0, 0.24)",
        gold: "0 12px 32px -8px rgba(201, 162, 39, 0.35)"
      }
    }
  },
  plugins: []
};
