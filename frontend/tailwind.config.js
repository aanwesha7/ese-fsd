/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkNavy: '#0f172a',
        darkPanel: '#1e293b',
        primary: '#6366f1',
        primaryHover: '#4f46e5',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to right, #4f46e5, #ec4899)',
      }
    },
  },
  plugins: [],
}
