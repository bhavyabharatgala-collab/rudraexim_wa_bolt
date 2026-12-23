/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FDF4EC',
          100: '#F9E4D0',
          200: '#F2C69F',
          300: '#E8A26B',
          400: '#DE7F3E',
          500: '#D0601B',
          600: '#B84B10',
          700: '#963B0F',
          800: '#793110',
          900: '#5F2A10',
        },
        pine: {
          50: '#F0F7F4',
          100: '#DCEEE4',
          200: '#BADCCA',
          300: '#8FC1AA',
          400: '#61A187',
          500: '#44826D',
          600: '#356858',
          700: '#2B5448',
          800: '#24443B',
          900: '#1E3832',
          950: '#0F201B',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(15, 32, 27, 0.06), 0 8px 24px -8px rgba(15, 32, 27, 0.12)',
        lift: '0 4px 8px rgba(15, 32, 27, 0.08), 0 20px 40px -12px rgba(15, 32, 27, 0.2)',
      },
    },
  },
  plugins: [],
};
