/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        arcade: {
          bg: "#0B0F17",
          panel: "#111827",
          card: "#182234",
          border: "#1F2E45",
          highlight: "#263B59",
        },
        amber: {
          glow: "#FEF08A",
          bright: "#FBBF24",
          primary: "#F59E0B",
          dark: "#B45309",
          deep: "#78350F",
        },
        cyan: {
          glow: "#A5F3FC",
          bright: "#22D3EE",
          primary: "#06B6D4",
          dark: "#0E7490",
          deep: "#164E63",
        },
        crimson: {
          bright: "#F87171",
          primary: "#EF4444",
          dark: "#991B1B",
        }
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        silkscreen: ['"Silkscreen"', 'monospace'],
        pixelify: ['"Pixelify Sans"', 'monospace'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'pixel-amber': '3px 3px 0px #78350F, -2px -2px 0px #FBBF24',
        'pixel-cyan': '3px 3px 0px #164E63, -2px -2px 0px #22D3EE',
        'pixel-dark': '4px 4px 0px #030712',
        'pixel-inset': 'inset 2px 2px 0px #030712, inset -2px -2px 0px #1F2E45',
        'pixel-glow-amber': '0 0 15px rgba(245, 158, 11, 0.4)',
        'pixel-glow-cyan': '0 0 15px rgba(6, 182, 212, 0.4)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'pixel-glitch': 'glitch 0.3s ease-in-out',
        'heal-sparkle': 'sparkle 1s ease-out',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.02)' },
        },
        'glitch': {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-3px, 3px)' },
          '40%': { transform: 'translate(-3px, -3px)' },
          '60%': { transform: 'translate(3px, 3px)' },
          '80%': { transform: 'translate(3px, -3px)' },
          '100%': { transform: 'translate(0)' },
        },
        'sparkle': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '50%': { transform: 'scale(1.1)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'scanline': {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        }
      }
    },
  },
  plugins: [],
}
