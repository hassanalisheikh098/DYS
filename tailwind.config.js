/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#064e3b",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
        serif: ["'Playfair Display'", "serif"],
      },
      borderRadius: {
        DEFAULT: "0rem",
        lg: "0rem",
        xl: "0rem",
        full: "9999px",
      },
    },
  },
  plugins: [],
};
