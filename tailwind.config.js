/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7f8',
          100: '#dceaed',
          200: '#bdd6dc',
          300: '#92bbc4',
          400: '#6098a6',
          500: '#427d8c',
          600: '#0A3847',
          700: '#294b56',
          800: '#234048',
          900: '#1f363d',
          950: '#0f1d21',
        },
      },
      fontFamily: {
        sans: ['Inter var', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 2s linear infinite',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}