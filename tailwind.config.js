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
          "gold-light": "#ECCE6B",
          "gold-pale": "#F5E6B3",
          "gold-deep": "#8A6D14",
          obsidian: "#0B0A09",
          noir: "#12100E",
          charcoal: "#1A1714",
          walnut: "#252019",
          slate: "#11151A",
          ivory: "#FAF6EE",
          parchment: "#F2EBDF",
          sand: "#E3D9C6",
          ink: "#191613",
          muted: "#5D554A"
        }
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"]
      },
      backgroundImage: {
        "gold-shimmer":
          "linear-gradient(110deg, #B89222 0%, #D4AF36 35%, #F3DC8A 50%, #D4AF36 65%, #9E7B18 100%)",
        "radial-celebration":
          "radial-gradient(ellipse at top, rgba(212, 175, 54, 0.18), transparent 65%)"
      },
      boxShadow: {
        gold: "0 12px 40px -8px rgba(212, 175, 54, 0.32)",
        luxe: "0 24px 60px -15px rgba(11, 10, 9, 0.45)"
      }
    }
  },
  plugins: []
};
