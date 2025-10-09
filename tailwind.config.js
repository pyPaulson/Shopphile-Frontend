/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./App.tsx",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        lato: ["Lato-Regular", "sans-serif"],
        "lato-bold": ["Lato-Bold", "sans-serif"],
        "lato-thin": ["Lato-Thin", "sans-serif"],
        "lato-black": ["Lato-Black", "sans-serif"],
        "lato-light": ["Lato-Light", "sans-serif"],
      },
      colors: {
        primary: {
          100: "#F8BD20",
          200: "#D8A300",
          300: "#B78900",
        },
        accent: {
          100: "#FFFBFF",
          200: "#F7EFE7",
        },
        white: {
          100: "#FFFFFF",
        },
        black: {
          DEFAULT: "#000000",
          100: "#8C8E98",
          200: "#666876",
          300: "#191D31",
        },
        secondary: {
          100: "#3B2F15",
          200: "#52452A",
          300: "#857556",
        },
        tertiary: {
          100: "#022105",
          200: "#456642",
          300: "#C6EDBE",
        },
        neutral: {
          100: "#F7EFE7",
          200: "#CCC5BD",
          300: "#B1AAA2",
          400: "#B1AAA2",
          500: "#969088",
          600: "#625E57",
        },
        danger: "#BA1A1A",
      },
    },
  },
  plugins: [],
};
