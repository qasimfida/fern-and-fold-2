/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        linen: '#F3EDE4',
        'linen-deep': '#E8E0D2',
        ink: '#211F1C',
        'ink-soft': '#55524A',
        clay: '#B5583A',
        'clay-deep': '#93432A',
        moss: '#6E7860',
        bone: '#FBF9F5',
        line: '#D9D0BF',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'thread-run': {
          '0%': { left: '-40%' },
          '100%': { left: '100%' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.15s ease',
        'thread-run': 'thread-run 1.1s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
