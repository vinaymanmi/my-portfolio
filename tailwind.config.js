/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#030609',
        midnight: '#07111F',
        electric: '#008CFF',
        cyanGlow: '#00E5FF',
        brightBlue: '#006EFF',
        iceWhite: '#F5F8FF',
        slateText: '#9BAFC4',
      },
      fontFamily: {
        display: ['"Chakra Petch"', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
