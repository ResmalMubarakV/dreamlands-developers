/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        emeralddeep: "#1B4332",
        leafvibrant: "#2D6A4F",
        leafsoft: "#40916C",
        botanicalmist: "#F2F8F4",
        lightsage: "#E4F1E9",
        teakbronze: "#9C6B3E",
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Playfair Display Fallback"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', '"Plus Jakarta Sans Fallback"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', '"JetBrains Mono Fallback"', "monospace"],
      },
    },
  },
  plugins: [],
};
