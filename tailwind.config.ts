import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        earth: {
          50: '#faf8f5',
          100: '#f3efe8',
          200: '#e5ddd0',
          300: '#d4c7b3',
          400: '#bfa891',
          500: '#a68b6f',
          600: '#8b6f55',
          700: '#6b5542',
          800: '#4a3b2e',
          900: '#2d241c',
        },
        sage: {
          50: '#f4f7f4',
          100: '#e4ebe4',
          200: '#c9d7c9',
          300: '#a3b9a3',
          400: '#7a9a7a',
          500: '#5a7d5a',
          600: '#466346',
          700: '#384f38',
          800: '#2d3f2d',
          900: '#243024',
        },
        gold: {
          400: '#d4a857',
          500: '#c9983f',
          600: '#b8872e',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
