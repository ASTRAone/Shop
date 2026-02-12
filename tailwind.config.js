// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Добавляем кастомный цвет
        'custom-gray': '#232323',
        // Или с разными оттенками
        'dark': {
          DEFAULT: '#232323',
          'light': '#3a3a3a',
          'dark': '#0a0a0a',
        }
      }
    },
  },
  plugins: [],
}