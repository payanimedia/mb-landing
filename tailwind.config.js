/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#1F1C72',
        'navy-dark': '#17146A',
        orange: '#E8500A',
        ink: '#0A0A0F',
        'ink-2': '#52525B',
        'ink-3': '#71717A',
        border: '#E4E4E7',
        surface: '#F4F4F5',
        'surface-2': '#FAFAFA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Bricolage Grotesque', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
