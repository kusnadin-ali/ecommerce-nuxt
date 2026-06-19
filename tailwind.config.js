/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/components/**/*.{js,vue,ts}",
    "./app/layouts/**/*.vue",
    "./app/pages/**/*.vue",
    "./app/plugins/**/*.{js,ts}",
    "./app/app.vue",
    "./app/error.vue",
    "./nuxt.config.{js,ts}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf2e9',
          100: '#fbe5d3',
          200: '#f7cca7',
          300: '#f3b27c',
          400: '#ef9950',
          500: '#e87f24',
          600: '#d0691b',
          700: '#ad5217',
          800: '#8b4115',
          900: '#713614',
          950: '#3d1b08'
        },
        secondary: {
          50: '#fffae9',
          100: '#fff4d2',
          200: '#ffe9a5',
          300: '#ffde78',
          400: '#ffd34b',
          500: '#ffc81e',
          600: '#d9aa1a',
          700: '#b38c15',
          800: '#8c6e11',
          900: '#66500c',
          950: '#403208'
        },
        background: '#ffffff',
        'text-primary': '#000000',
        accent: {
          50: '#f1f6fa',
          100: '#e3edf4',
          200: '#c7dbee',
          300: '#abc9df',
          400: '#8fb7d5',
          500: '#73a5ca',
          600: '#628cac',
          700: '#51738d',
          800: '#3f5b6f',
          900: '#2e4251',
          950: '#1d2933'
        }
      }
    },
  },
  plugins: [],
}
