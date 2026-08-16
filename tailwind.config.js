/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forex: {
          base: '#080604',
          bank: '#110e0a',
          card: '#1a1610',
          gold: '#d97706',
          sand: '#fbbf24',
          emerald: '#10b981',
          rose: '#f43f5e',
          border: '#2a2218',
          text: '#fffbeb',
          muted: '#a8a29e',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      }
    },
  },
  plugins: [],
}
