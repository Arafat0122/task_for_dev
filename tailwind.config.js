/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        purls: {
          cyan: '#A2FAFF',
          blueMid: '#51C4ED',
          blueDeep: '#272A94',
        },
        obsidian: '#111314', // The "black impression"
        icetest: '#F7FCFE', // Soft background tint
      },
      fontFamily: {
        handwritten: ['Caveat', 'cursive'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}