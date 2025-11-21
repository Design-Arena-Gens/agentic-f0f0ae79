/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#34d399",
          dark: "#059669",
        },
      },
      boxShadow: {
        glow: "0 0 40px rgba(16, 185, 129, 0.25)",
      },
    },
  },
  plugins: [],
};
