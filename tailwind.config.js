/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F7F6F2',
        'alabaster-soft': '#EFECE4',
        pine: '#1A2421',
        'pine-light': '#24332E',
        'pine-muted': '#52605B',
        champagne: '#C5A059',
        'champagne-dark': '#AE8942',
        night: '#0E1A33',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
