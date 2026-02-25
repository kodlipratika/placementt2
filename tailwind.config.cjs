/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "hsl(245 58% 51%)",
        ink: "hsl(240 26% 18%)",
        surface: "hsl(240 60% 98%)",
        muted: "hsl(240 12% 45%)"
      }
    }
  },
  plugins: []
};
