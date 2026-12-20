/** @type {import('tailwindcss').Config} */
module.exports = {
  // Scan the generated HTML and the scripts that add classes at runtime.
  content: [
    './*.html',
    './{about,contact,faq,privacy-policy,terms-and-conditions,services,areas,cities,blog}/**/*.html', './src/assets/js/**/*.js', './src/templates/**/*.js'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.75rem', lg: '3rem', xl: '4rem' },
      screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1240px', '2xl': '1280px' },
    },
    extend: {
      colors: {
        brand: { // burgundy — primary brand colour
          50: '#fbf2f4', 100: '#f6e1e6', 200: '#ecc0ca', 300: '#dd93a4',
          400: '#c6617b', 500: '#af3857', 600: '#9b2242', 700: '#7f1b36', 800: '#65152b', 900: '#4f1022', 950: '#330914',
        },
        accent: { 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706' },
        whats: { 600: '#0f766e', 700: '#115e59' },
      },
      fontFamily: {
        sans: ['Cairo', 'Tahoma', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      maxWidth: { prose: '72ch' },
    },
  },
  plugins: [],
};
