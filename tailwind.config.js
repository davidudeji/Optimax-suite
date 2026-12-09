/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts,scss,css}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        customBlue: '#08091F',
        customGreen: '#03C3B7',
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
