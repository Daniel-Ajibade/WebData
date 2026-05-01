/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A0F1E',
          secondary: '#0D1526',
          surface: '#111827',
          border: '#1E2D45',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E2BC6A',
        },
        muted: '#94A3B8',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}