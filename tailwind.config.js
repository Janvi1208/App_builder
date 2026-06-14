/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0f1117',
          surface: '#1a1d27',
          elevated: '#21253a',
          border: '#2a2f45',
        },
        accent: {
          blue: '#4f8ef7',
          green: '#22c55e',
          yellow: '#eab308',
          red: '#ef4444',
        }
      }
    },
  },
  plugins: [],
}
