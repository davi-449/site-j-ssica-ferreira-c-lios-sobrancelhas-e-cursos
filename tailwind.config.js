/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAFAFA',
        foreground: '#1A1614',
        primary: {
          DEFAULT: '#C89B51',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#F4EBE6',
          foreground: '#1A1614',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
}