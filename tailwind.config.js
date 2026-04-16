/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#fdfbf3',
          100: '#faf4dc',
          200: '#f3e6b0',
          300: '#ecd47a',
          400: '#e3c04a',
          500: '#c9a227',
          600: '#a8841c',
          700: '#856618',
          800: '#634c13',
          900: '#42340e',
        },
        charcoal: {
          DEFAULT: '#1a1a1a',
          light: '#2a2a2a',
          mid: '#3a3a3a',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Heebo', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'widest-2': '0.25em',
        'widest-3': '0.35em',
      },
    },
  },
  plugins: [],
}
