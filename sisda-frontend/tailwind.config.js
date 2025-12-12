/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        sisda: {
          dark: '#0B1739',
          darkLight: '#162345',
          orange: '#F2994A',
          bg: '#F5F6FA',
        }
      }
    },
  },
  plugins: [],
}