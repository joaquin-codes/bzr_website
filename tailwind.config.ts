import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bzr: {
          cream: '#F0E4D4',
          'cream-dark': '#E0D0BC',
          'cream-light': '#FAF4EA',
          black: '#1A1A1A',
          purple: '#6D0078',
          red: '#BB1200',
          yellow: '#A8A100',
          teal: '#4A9F6E',
          surface: '#C8C0B4',
          'surface-light': '#D8D0C4',
        },
        background: '#F0E4D4',
        foreground: '#1A1A1A',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        retro: ['"VT323"', '"Courier New"', 'monospace'],
      },
      borderRadius: {
        lg: '0px',
        md: '0px',
        sm: '0px',
        DEFAULT: '0px',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
