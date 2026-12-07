/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#F1EBDD', deep: '#E7DFCD' },
        ink: { DEFAULT: '#14110F', soft: '#4A433D' },
        brick: { DEFAULT: '#C2391F', dark: '#9E2C16' },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '84rem' },
    },
  },
  plugins: [],
};
