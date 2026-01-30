/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx}",
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2f4f1f',  
        secondary: '#064e3b', 
      },
      fontFamily: {
        heading: ['var(--font-abel)', 'sans-serif'],
        body: ['var(--font-adamina)', 'serif'],
      },
    },
  },
  plugins: [],
};