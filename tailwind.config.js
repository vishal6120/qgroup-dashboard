/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // ADD THIS SECTION FOR THE CONTINUOUS SLIDE ANIMATION
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }, // Scrolls half the width of the [200%] container
        },
      },
      animation: {
        marquee: 'marquee 25s linear infinite', // Adjust '25s' to change the scrolling speed
      },
      // END OF ANIMATION SECTION
    },
  },
  plugins: [],
}