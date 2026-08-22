/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0B0F19",
          surface: "#111827",
          card: "#1E293B",
          border: "#334155",
          borderBright: "#475569",
          yellow: "#FACC15",
          yellowHover: "#FDE047",
          yellowDark: "#CA8A04",
          coral: "#F43F5E",
          coralDark: "#9F1239",
          textPrimary: "#FFFFFF",
          textSecondary: "#CBD5E1",
          textMuted: "#94A3B8",
        }
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        silkscreen: ['"Silkscreen"', 'monospace'],
        pixelify: ['"Pixelify Sans"', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'pixel-yellow': '4px 4px 0px #854D0E',
        'pixel-dark': '4px 4px 0px #000000',
        'pixel-card': '4px 4px 0px #0F172A',
        'glow-yellow': '0 0 25px rgba(250, 204, 21, 0.25)',
      },
    },
  },
  plugins: [],
}
