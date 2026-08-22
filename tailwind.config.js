/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: "#0A0D14",
          surface: "#121722",
          card: "#182030",
          border: "#232D42",
          hover: "#2A364F",
          muted: "#64748B",
        },
        yellow: {
          bright: "#FDE047",
          primary: "#FACC15",
          amber: "#F59E0B",
          dark: "#CA8A04",
          deep: "#854D0E",
        },
        coral: {
          bright: "#FDA4AF",
          primary: "#F43F5E",
          dark: "#BE123C",
        },
        zinc: {
          light: "#F1F5F9",
          slate: "#94A3B8",
          dark: "#334155",
        }
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        silkscreen: ['"Silkscreen"', 'monospace'],
        pixelify: ['"Pixelify Sans"', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'pixel-yellow': '3px 3px 0px #854D0E',
        'pixel-dark': '4px 4px 0px #030712',
        'pixel-card': '4px 4px 0px #080B11',
      },
    },
  },
  plugins: [],
}
