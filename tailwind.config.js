/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0d7ff2",
        "background-light": "#f5f7f8",
        "background-dark": "#101922",
        "surface-dark": "#1b2127",
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "Montserrat", "Inter", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        full: "9999px",
      },
    },
  },
  darkMode: "class",
  plugins: [],
};
