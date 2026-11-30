/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts,scss,css}"],
  theme: {
    extend: {
      colors: {
                        customBlue: '#0062D3',
                        customGreen: '#A8CAF0',
                        customBlueHover: '#004FAE',
                        customGreenHover: '#F3F6FB',
                     },
      screens: {
        mid: '1358px'
      },
    },

  },
  plugins: [],
};
