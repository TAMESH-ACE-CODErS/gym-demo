/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090B',
        charcoal: '#121216',
        elevated: '#18181D',
        ember: '#FF4D1C',
        gold: '#F59E0B',
        chalk: '#FAFAFA',
        muted: '#A1A1AA',
      },
      borderColor: {
        hairline: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        brutal: '-0.045em',
      },
      boxShadow: {
        ember: '0 18px 60px -22px rgba(255,77,28,0.65)',
        lift: '0 32px 80px -32px rgba(0,0,0,0.9)',
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
};
