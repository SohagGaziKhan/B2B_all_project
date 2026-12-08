/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5F2EC",
        ink: "#0A0A0A",
        rust: "#C44B2B",
        sand: "#C8B89A",
        sage: "#4A6741",
        bark: "#6B4F3A",
        mist: "#E8E3D8",
        smoke: "#9B9186",
        paper: "#FDFAF5",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Syne", "sans-serif"],
      },
    },
  },
  plugins: [],
};
