/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#7A1F32', // Royal Burgundy
          light: '#91273F',
          dark: '#5C1725',
        },
        secondary: {
          DEFAULT: '#C8A45A', // Luxury Gold
          light: '#D4B875',
          dark: '#B08E44',
        },
        bgWarm: {
          DEFAULT: '#F8F4ED', // Soft Alabaster
          dark: '#1C1917',
        },
        textDark: {
          DEFAULT: '#2F2A26', // Espresso Dark
          light: '#655C56',
          dark: '#F3F4F6',
        },
        accent: {
          DEFAULT: '#E9D8C5', // Champagne Accent
          light: '#F3E9DD',
          dark: '#D0BCA6',
        }
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
