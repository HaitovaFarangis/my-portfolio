/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        base: {
          900: "#1F1F1F",
          800: "#2C2C2C", // your chosen dark gray
          700: "#3B3F45", // cards/buttons
          600: "#4A4E55", // hover states
          500: "#5C6067", // borders/dividers
          400: "#6E7279", // secondary text
          300: "#80848B", // placeholder text
          200: "#92969C", // disabled text
          100: "#A5A9AF", // light gray
          50:  "#B8BCBF", // very light gray
          
        },
       
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};
