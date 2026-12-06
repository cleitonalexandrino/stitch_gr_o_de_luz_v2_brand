/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Grão de Luz Official Brand Tokens
        gdl: {
          gold: "#B3A374",      // Primary accent, borders, interactive icon badges
          bg: "#EFEBEB",        // Soft warm neutral background surface
          amber: "#FFBB3E",     // Halo, candlelight bloom, glow highlights
          dark: "#1A1A1A",      // High-contrast text & botanical linework
          white: "#FFFFFF",     // Cutout icons & clean card backgrounds
          card: "#FBF9F9",      // Delicate warm paper card surface
          sand: "#E5DFD9",      // Subtle card border
          muted: "#66615B",     // Secondary text
        },
        // Mapped UI Tokens
        "surface": "#EFEBEB",
        "surface-container-low": "#F8F5F4",
        "surface-container": "#F2ECE8",
        "surface-container-high": "#E8E0D9",
        "surface-container-highest": "#DDD3C9",
        "on-surface": "#1A1A1A",
        "on-surface-variant": "#59534E",
        "primary": "#B3A374",
        "on-primary": "#FFFFFF",
        "primary-container": "#C5B68A",
        "secondary": "#516447",
        "on-secondary": "#FFFFFF",
        "tertiary": "#FFBB3E",
        "outline-variant": "#D9D0C3",
      },
      fontFamily: {
        serif: ["'The Seasons'", "'Cinzel'", "'Playfair Display'", "Georgia", "serif"],
        sans: ["'Open Sans'", "system-ui", "-apple-system", "sans-serif"],
        heading: ["'The Seasons'", "'Cinzel'", "'Playfair Display'", "Georgia", "serif"],
        body: ["'Open Sans'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        'halo': '0 0 35px -5px rgba(255, 187, 62, 0.45)',
        'candle': '0 8px 30px rgba(179, 163, 116, 0.25)',
        'luxe': '0 12px 40px -10px rgba(26, 26, 26, 0.08), 0 0 0 1px rgba(179, 163, 116, 0.2)',
      }
    },
  },
  plugins: [],
}
