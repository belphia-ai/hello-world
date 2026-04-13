/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bone: '#F5F1E8',
        bone2: '#ECE6D3',
        ink: '#0A0A0A',
        tomato: '#FF4B1F',
        cobalt: '#1E3A8A',
        moss: '#3F5B3A',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        brut: '6px 6px 0 0 #0A0A0A',
        'brut-lg': '10px 10px 0 0 #0A0A0A',
        'brut-sm': '3px 3px 0 0 #0A0A0A',
        'brut-tomato': '6px 6px 0 0 #FF4B1F',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
}
