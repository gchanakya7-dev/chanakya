/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // High Contrast Monochrome Theme
        stone: {
          50: '#D4D4D4',  // Main Background (Light Grey)
          100: '#C4C4C4',
          200: '#A3A3A3',
          300: '#737373',
          400: '#525252',
          500: '#000000', // Primary Accent (Black)
          600: '#171717',
          700: '#262626',
          800: '#404040',
          900: '#000000', // Primary Text (Black)
        },
        primary: {
          400: '#404040',
          500: '#000000', // Black
          600: '#171717',
        },
        sky: {
          50: '#F5F5F5',
          100: '#E5E5E5',
          500: '#000000', // Map to Black
          600: '#262626',
        },
        blue: {
          500: '#000000',
          600: '#171717',
        },
        teal: {
          400: '#A3A3A3',
          500: '#525252',
          600: '#262626',
        },
        indigo: {
          500: '#000000',
          600: '#171717',
        },
        // Semantic aliases
        accent: '#FFFFFF', // White Accent
        secondary: '#D4D4D4',
        dark: '#000000',
        light: '#FFFFFF',
      }
    },
  },
  plugins: [],
}
