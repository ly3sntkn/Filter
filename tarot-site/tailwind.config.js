/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: { DEFAULT: '#0B0A1A', 800: '#120F28', 700: '#1A1536' },
        gold: { DEFAULT: '#C9A24B', light: '#E6C980', dark: '#8E6F2C' },
        amethyst: { DEFAULT: '#5B3A8C', light: '#8C6BC0', dark: '#2E1C4D' },
        bordeaux: { DEFAULT: '#6E1A2B', light: '#9B2C42' },
        parchment: { DEFAULT: '#EDE3CC', dim: '#BDB29A' },
      },
      fontFamily: {
        display: ['Cinzel', 'Cormorant Garamond', 'serif'],
        serif: ['"EB Garamond"', 'Georgia', 'serif'],
        accent: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        halo: '0 0 0 1px rgba(201,162,75,.6), 0 0 40px 6px rgba(201,162,75,.35), 0 30px 60px -20px rgba(0,0,0,.8)',
        card: '0 25px 50px -20px rgba(0,0,0,.85), 0 0 0 1px rgba(201,162,75,.25)',
      },
      keyframes: {
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        floaty: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        spinslow: { to: { transform: 'rotate(360deg)' } },
      },
      animation: {
        shimmer: 'shimmer 6s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        marquee: 'marquee 60s linear infinite',
        spinslow: 'spinslow 120s linear infinite',
      },
    },
  },
  plugins: [],
};
