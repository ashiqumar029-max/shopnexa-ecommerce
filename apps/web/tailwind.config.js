/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: { brand: { 500: "#4f46e5", 600: "#4338ca", 700: "#3730a3" } },
    },
  },
  plugins: [],
};
