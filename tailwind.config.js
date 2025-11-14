// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      // Add your key colors
      colors: {
        primary: '#1D4ED8',   // Deep blue
        secondary: '#9333EA', // Purple
        success: '#10B981',   // Green
        warning: '#F59E0B',   // Orange
        danger: '#EF4444',    // Red
        light: '#F3F4F6',     // Light gray
        dark: '#111827',      // Near black
      },
      // Add common font
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      // Useful rounded corners
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
      },
      // Extra spacing classes
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
      }
    },
  },
  plugins: [],
}