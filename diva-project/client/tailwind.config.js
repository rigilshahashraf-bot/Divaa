/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-bg": "#FCFAF6",       // Warm luxury soft cream base canvas
        "brand-card": "#FCFAF6",     // Solid warm cream container
        "brand-burgundy": "#3D0C15", // Deep royal burgundy
        "brand-charcoal": "#11090B", // Rich near-black contrast
        "brand-beige": "#F4EFEB",    // Secondary warm beige tone
        "brand-border": "rgba(61, 12, 21, 0.15)", // Elegant hairline burgundy border
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        flat: "0 0 0 1px rgba(61, 12, 21, 0.1)", // Flat hairline box-shadow
      }
    },
  },
  plugins: [],
}
