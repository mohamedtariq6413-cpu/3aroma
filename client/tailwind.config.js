/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        neon: {
          cyan: '#00f5ff',
          pink: '#ff2d78',
          yellow: '#f5d020',
          green: '#39ff14',
          purple: '#bf00ff',
        },
        dark: {
          900: '#030712',
          800: '#0a0f1e',
          700: '#0d1530',
          600: '#111827',
          500: '#1a2744',
        },
      },
      fontFamily: {
        cyber: ['"Orbitron"', 'monospace'],
        body: ['"Share Tech Mono"', 'monospace'],
      },
      animation: {
        'pulse-neon': 'pulseNeon 2s infinite',
        'flicker': 'flicker 3s infinite',
        'scan': 'scan 8s linear infinite',
        'glitch': 'glitch 0.3s ease infinite',
      },
      keyframes: {
        pulseNeon: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.7 },
        },
        flicker: {
          '0%, 95%, 100%': { opacity: 1 },
          '96%, 99%': { opacity: 0.3 },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '33%': { transform: 'translate(-2px, 1px)' },
          '66%': { transform: 'translate(2px, -1px)' },
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 10px #00f5ff, 0 0 30px #00f5ff44',
        'neon-pink': '0 0 10px #ff2d78, 0 0 30px #ff2d7844',
        'neon-green': '0 0 10px #39ff14, 0 0 30px #39ff1444',
      },
    },
  },
  plugins: [],
}
