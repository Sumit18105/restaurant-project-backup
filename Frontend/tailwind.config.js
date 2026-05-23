/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        dark: "#0E0E0E",
        darkSecondary: "#161616",
        cardDark: "#1C1C1C",
        gold: "#C6A75E",
        goldHover: "#D4B46A",
        muted: "#B3B3B3",
        adminBg: "#F5F6F8"
      }
    }
  },
  plugins: [],
}