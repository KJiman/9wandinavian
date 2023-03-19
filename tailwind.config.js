/** @type {import('tailwindcss').Config} */

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      aspectRatio: {
        '8/11': '8 / 11',
        '8/9': '8 / 9',
      },
      maxWidth: {
        800: '800px',
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.text-shadow': {
          textShadow: '0px 3px 20px gray',
        },
      })
    },
  ],
}
