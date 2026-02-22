/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.tsx",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "schoolbus-yellow": "#f5a500",
        "midnight-blue": "#142143",
        "light-grey": "#e4e4e4",
        "sky-blue": "#1a5d94",
      },
    },
  },
  plugins: [],
};
