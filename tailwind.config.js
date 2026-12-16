/** @type {import('tailwindcss').Config} */
module.exports = {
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
          gold: "#D4AF36",
          "gold-light": "#E7C963",
          "gold-pale": "#F3E5B5",
          "gold-deep": "#856812",
          obsidian: "#0A0A09",
          noir: "#11100F",
          charcoal: "#181715",
          walnut: "#221E19",
          slate: "#0E1217",
          ivory: "#FAF8F4",
          parchment: "#F3EFE7",
          sand: "#E4DDD0",
          ink: "#141311",
          muted: "#5E584F"
        }
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        gold: "0 10px 30px -10px rgba(212, 175, 54, 0.28)",
        luxe: "0 24px 64px -16px rgba(10, 10, 9, 0.42)",
        subtle: "0 12px 32px -12px rgba(20, 19, 17, 0.07)"
      }
    }
  },
  plugins: []
};
