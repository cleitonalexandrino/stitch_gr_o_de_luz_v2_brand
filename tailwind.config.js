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
        gdl: {
          gold: "#B3A374",
          bg: "#EFEBEB",
          linen: "#EFEBEB",
          stone: "#DDD9D2",
          amber: "#FFBB3E",
          bronze: "#806739",
          ink: "#2B2620",
          dark: "#2B2620",
          white: "#FFFFFF",
          card: "#FAF8F7",
          sand: "#E2DDD6",
          muted: "#5E5850",
        },
        "surface": "#EFEBEB",
        "surface-container-low": "#F8F6F5",
        "surface-container": "#F1ECE8",
        "surface-container-high": "#E6DFD8",
        "surface-container-highest": "#DBD2C8",
        "on-surface": "#2B2620",
        "on-surface-variant": "#5E5850",
        "primary": "#B3A374",
        "on-primary": "#FFFFFF",
        "primary-container": "#C5B68A",
        "secondary": "#806739",
        "on-secondary": "#FFFFFF",
        "tertiary": "#FFBB3E",
        "outline-variant": "#D6CEC2",
      },
      fontFamily: {
        serif: ["'The Seasons'", "'Cormorant Garamond'", "'Playfair Display'", "Georgia", "serif"],
        sans: ["'Open Sans'", "system-ui", "-apple-system", "sans-serif"],
        heading: ["'The Seasons'", "'Cormorant Garamond'", "'Playfair Display'", "Georgia", "serif"],
        body: ["'Open Sans'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        'halo': '0 0 35px -5px rgba(255, 187, 62, 0.38)',
        'candle': '0 10px 30px -8px rgba(128, 103, 57, 0.22)',
        'luxe': '0 16px 40px -14px rgba(43, 38, 32, 0.08)',
      }
    },
  },
  plugins: [],
}
