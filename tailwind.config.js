/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ["Outfit", "sans-serif"],
      },
      colors: {
        velvet: {
          bg: "#0a0a0b",
          card: "#111113",
          border: "rgba(255,255,255,0.04)",
          purple: "#c084fc",
          pink: "#f472b6",
          orange: "#fb923c",
        },
      },
    },
  },
  plugins: [],
};
