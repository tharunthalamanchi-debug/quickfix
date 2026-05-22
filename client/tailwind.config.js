/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf3f4',
          100: '#fbe4e6',
          200: '#f7ced2',
          300: '#f0acb4',
          400: '#e57a87',
          500: '#d75061',
          600: '#c13548',
          700: '#a22938',
          800: '#872533',
          900: '#71232e',
        },
        secondary: {
          50: '#f4f6fa',
          100: '#e7ecf4',
          200: '#ced9ea',
          300: '#a6bcd9',
          400: '#7899c4',
          500: '#567db2',
          600: '#436394',
          700: '#364f77',
          800: '#2f4362',
          900: '#2a3952',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
