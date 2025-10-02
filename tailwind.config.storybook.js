/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './.storybook/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          gold: '#D4AF37',
          'dark-gold': '#B8941F',
          platinum: '#E5E4E2',
          charcoal: '#36454F',
          'deep-navy': '#1B2951',
        },
      },
      fontFamily: {
        luxury: ['serif'],
      },
    },
  },
  plugins: [],
}