/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBlack: "#000000",
        lightWhite: "#ffffff",
      },

      fontFamily: {
        roboto: ["Roboto", "sans-serif"],
      },

      spacing: {
        '18': '4.5rem',   
        '24': '6rem',     
        '30': '7.5rem',   
      },
    },
  },
  plugins: [],
};
