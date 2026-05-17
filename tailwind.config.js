/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        barr: {
          gray: '#F2F2F2',
          charcoal: '#262626',
          footer: '#2B2B2B',
          beige: '#E5D8C9',
          quote: '#7A8B99',
          accent: '#70CCF4',
        },
      },
      fontFamily: {
        serif: ['"PT Serif"', 'Georgia', 'serif'],
        display: ['Arapey', 'Georgia', 'serif'],
        sans: ['Montserrat', 'Helvetica Neue', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.35em',
        label: '0.2em',
        wide: '0.15em',
      },
      maxWidth: {
        content: '1400px',
      },
      spacing: {
        section: '5rem',
        'section-lg': '7.5rem',
      },
    },
  },
  plugins: [],
};
