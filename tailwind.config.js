/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts,scss,css}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['IBM Plex Sans', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        customBlue: 'rgb(var(--brand-navy-rgb) / <alpha-value>)',
        customGreen: 'rgb(var(--brand-teal-rgb) / <alpha-value>)',
        customBlueHover: '#024B74',
        customGreenHover: '#018BA3',
        navy: '#011E34',
        'brand-bg': 'var(--bg)',
        'brand-surface': 'var(--surface)',
        'brand-raised': 'var(--raised)',
        'brand-text': 'var(--text)',
        'brand-muted': 'var(--muted)',
        'brand-divider': 'var(--divider)',
        'brand-input': 'var(--input-border)',
        'brand-accent': 'var(--accent)',
        'brand-cta-bg': 'var(--cta-bg)',
        'brand-cta-fg': 'var(--cta-fg)',
      },
      screens: {
        mid: '1358px'
      },
    },

  },
  plugins: [],
};
