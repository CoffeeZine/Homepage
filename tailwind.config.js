/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "store-bg": "#FFFFFF",
        "store-cream": "#F8F7F4",
        "store-sage": "#EEF4F0",
        "store-ink": "#1A1D1F",
        "store-muted": "#5F666D",
        "store-forest": "#1B5E3F",
        "store-forest-dark": "#13462E",
        "store-maple": "#A8441F",
        "store-maple-soft": "#FDF1EC",
        "store-border": "#E5E7EB",
      },
    },
  },
  plugins: [],
};
