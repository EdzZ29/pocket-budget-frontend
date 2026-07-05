/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          // Green gradient stops, matching the onboarding mockups.
          "green-light": "#1FA85A",
          "green-mid": "#0E7A3B",
          "green-dark": "#064E28",
          // Accent for the wordmark tail and highlighted title words.
          accent: "#F6A31E",
        },
      },
    },
  },
  plugins: [],
};
