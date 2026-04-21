// tailwind.config.js
// Tailwind needs to know which files to scan for class names.
// We also extend the theme with our custom colours and font.

/** @type {import('tailwindcss').Config} */
export default {
  // Tell Tailwind to scan these files for class names
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Our custom colour palette
        navy:   '#1a1f3a',   // Primary background
        gold:   '#f59e0b',   // Highlights (league leader, winner scores)
        // Tailwind already has a 'purple' scale built in.
        // purple-800 (#6b21a8) is exactly our accent colour — use that directly.
      },
      fontFamily: {
        // Inter loaded from Google Fonts in index.html
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
