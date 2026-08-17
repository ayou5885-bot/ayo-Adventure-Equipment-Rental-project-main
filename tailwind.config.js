/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F2F5F2',
          100: '#DCE5DC',
          200: '#B3C6B3',
          300: '#8AA88A',
          400: '#5E7F5E',
          500: '#3D5C3D',
          600: '#2A4A2A',
          700: '#1F3D2B',
          800: '#163020',
          900: '#0E2014',
        },
        charcoal: {
          50: '#F5F5F4',
          100: '#E7E5E4',
          200: '#D6D3D1',
          300: '#A8A29E',
          400: '#78716C',
          500: '#57534E',
          600: '#44403C',
          700: '#292524',
          800: '#1C1917',
          900: '#0C0A09',
        },
        sand: {
          50: '#FAF6EF',
          100: '#F0E6D2',
          200: '#E1CFAB',
          300: '#D0B683',
          400: '#C0A062',
          500: '#B89968',
          600: '#9A7E50',
          700: '#7A6440',
          800: '#5C4D30',
          900: '#3D3320',
        },
        cream: '#F7F4EF',
      },
      fontFamily: {
        display: ['"Archivo"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-tight': '-0.04em',
        'tight': '-0.02em',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(1.06)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'line-grow': {
          '0%': { transform: 'scaleY(0)' },
          '100%': { transform: 'scaleY(1)' },
        },
        'scroll-hint': {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '40%': { opacity: '1' },
          '100%': { transform: 'translateY(14px)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 1.2s ease both',
        'scale-in': 'scale-in 1.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        'line-grow': 'line-grow 1s cubic-bezier(0.22, 1, 0.36, 1) both',
        'scroll-hint': 'scroll-hint 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
