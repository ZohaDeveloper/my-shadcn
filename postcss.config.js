/** @type {import('postcss-load-config').Config} */
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},  // ✅ Use the new plugin
    autoprefixer: {},
  },
}
