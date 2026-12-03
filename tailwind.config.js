/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts,scss,css}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        customBlue: '#232F72',
        customGreen: '#36ADA3',
        customBlueHover: '#2F578A',
        customGreenHover: '#2F578A',
      },
      screens: {
        mid: '1358px'
      },
    },

  },
  plugins: [],
};
