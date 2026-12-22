/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#1a1530',
          light: '#2d2550',
        },
        parchment: '#faf6ef',
        accent: {
          DEFAULT: '#7c5cff',
          dark: '#5b3fd6',
        },
        gold: '#d4a23a',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(26, 21, 48, 0.25)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}