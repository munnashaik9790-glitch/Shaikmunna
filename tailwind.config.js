/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#040816',
        panel: '#0f172a',
        cyan: '#00f5ff',
        violet: '#8b5cf6',
        amber: '#f59e0b',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(0, 245, 255, 0.14)',
      },
    },
  },
  plugins: [],
}
