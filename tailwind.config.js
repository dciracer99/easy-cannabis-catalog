/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Premium B2B palette — deep charcoal/forest with a muted gold accent.
        ink: '#0f1311',
        panel: '#171c19',
        panel2: '#1f2622',
        line: '#2c352f',
        moss: '#6f8f7a',
        sage: '#a8c2b0',
        gold: '#c8a96a',
        goldsoft: '#e3d2ac',
        cream: '#f4f1ea',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Fraunces"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.4), 0 8px 24px -12px rgba(0,0,0,0.6)',
      },
    },
  },
  plugins: [],
}
