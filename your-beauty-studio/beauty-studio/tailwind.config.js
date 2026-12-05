export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF8F3', champagne: '#EFE3D0', sand: '#E4D4BC',
        rose: { DEFAULT: '#B98A86', deep: '#9A6B68', mist: '#F0DEDA' },
        cocoa: { DEFAULT: '#5A443A', soft: '#8A7568' },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
