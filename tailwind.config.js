/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF8F3",
        ink: "#1B1B1A",
        muted: "#706C60",
        hairline: "#E4E0D4",
        indigo: {
          DEFAULT: "#2A3F82",
          dark: "#1D2C5C",
        },
        coral: "#E1573F",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
