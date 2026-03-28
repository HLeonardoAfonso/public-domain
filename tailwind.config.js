/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'jost': ['"Jost"', 'sans-serif'],
        'playfair': ['"Playfair Display"', 'serif'],
        'josefin': ['"Josefin Sans"', 'sans-serif'],
      },
      colors: {
        'pd': {
          'black':    '#0a0805',
          'brown':    '#0e0b07',
          'gold':     '#d4a017',
          'gold-lt':  '#f0d080',
          'sepia':    '#c8a96e',
          'amber':    '#7a4e2d',
          'amber-dk': '#3d2a14',
          'muted':    '#5a3e25',
          'green':    '#7ab87a',
          'green-dk': '#3d6e3d',
        },
      },
      keyframes: {
        flicker: {
          '0%':   { filter: 'brightness(1)' },
          '25%':  { filter: 'brightness(1.15)' },
          '50%':  { filter: 'brightness(0.95)' },
          '75%':  { filter: 'brightness(1.08)' },
          '100%': { filter: 'brightness(1)' },
        },
        'fade-in': {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'modal-in': {
          '0%':   { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'flicker':  'flicker 0.15s ease',
        'fade-in':  'fade-in 0.4s ease forwards',
        'modal-in': 'modal-in 0.25s ease forwards',
      },
    },
  },
  plugins: [],
};