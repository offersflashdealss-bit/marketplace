/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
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
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
      },
      fontFamily: {
        luxury: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'luxury-gradient': 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [
    require('daisyui'),
    require('@tailwindcss/typography'),
  ],
  daisyui: {
    themes: [
      'light',
      'dark',
      'luxury-tropical',
      {
        luxury: {
          primary: '#D4AF37',
          secondary: '#B8941F',
          accent: '#E5E4E2',
          neutral: '#36454F',
          'base-100': '#FFFFFF',
          'base-200': '#F8F9FA',
          'base-300': '#E9ECEF',
          info: '#3ABFF8',
          success: '#36D399',
          warning: '#FBBD23',
          error: '#F87272',
        },
        gaming: {
          primary: '#00FF88',
          secondary: '#FF0080',
          accent: '#00D4FF',
          neutral: '#1A1B23',
          'base-100': '#0F0F14',
          'base-200': '#1A1B23',
          'base-300': '#2A2B35',
          info: '#00D4FF',
          success: '#00FF88',
          warning: '#FFB000',
          error: '#FF5555',
        },
      },
    ],
    base: true,
    styled: true,
    utils: true,
  },
}