/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#350000ff",
        paper: "#db9600ff",
        subtle: "#0054fcff",
        accent: "#834d4dff",
        border: "#000205ff"
      },
      boxShadow: { card: "0 8px 24px rgba(15, 23, 42, 0.06)" }
    },
    fontFamily: { sans: ["Inter","system-ui","Segoe UI","Roboto","Arial","sans-serif"] }
  },
  plugins: [],
}
