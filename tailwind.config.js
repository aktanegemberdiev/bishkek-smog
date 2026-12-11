/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#0E1013',
        surface: '#16191F',
        ash: '#9CA3AF',
        snow: '#F9FAFB',
        amber: { DEFAULT: '#F59E0B' },
        crimson: '#EF4444',
        alpine: '#38BDF8',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
