/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1c2430',
        parchment: '#faf7f2',
        brand: {
          50: '#f2f6f4',
          100: '#dfe9e3',
          200: '#bfd3c8',
          300: '#96b5a4',
          400: '#6b937d',
          500: '#4a7660',
          600: '#385d4b',
          700: '#2d4a3c',
          800: '#253c31',
          900: '#1f3129',
        },
        gold: {
          400: '#d8b76a',
          500: '#c49c4a',
          600: '#a87f36',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: [
          '"Segoe UI"',
          'system-ui',
          '-apple-system',
          '"Noto Sans Malayalam"',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
