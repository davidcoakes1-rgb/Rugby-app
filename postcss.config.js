// postcss.config.js
// PostCSS is a tool that processes our CSS.
// Tailwind runs as a PostCSS plugin, which is how it converts
// our @tailwind directives into real CSS at build time.

export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},  // Adds vendor prefixes for cross-browser compatibility
  },
}
