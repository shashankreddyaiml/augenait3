/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F5F6F8',
          dark: '#0B0E14',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#131722',
        },
        ink: {
          DEFAULT: '#14171F',
          dim: '#585F6E',
          dark: '#E7EAF2',
          'dim-dark': '#9096A8',
        },
        line: {
          DEFAULT: '#DDE1E7',
          dark: '#232838',
        },
        primary: {
          DEFAULT: '#0E7C7B',
          hover: '#0B5F5E',
          light: '#E3F2F1',
          'light-dark': '#0F2A2A',
        },
        accent: {
          DEFAULT: '#F2A93B',
          hover: '#D68F1F',
        },
        success: {
          DEFAULT: '#1E8A6E',
          light: '#E4F3EE',
          'light-dark': '#102420',
        },
        danger: {
          DEFAULT: '#C0334D',
          light: '#FBE8EC',
          'light-dark': '#2A1219',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        blueprint:
          'linear-gradient(rgba(14,124,123,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(14,124,123,0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '28px 28px',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        dash: {
          to: { strokeDashoffset: 0 },
        },
        fadeIn: {
          from: { opacity: 0, transform: 'translateY(4px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        rise: {
          from: { opacity: 0, transform: 'translateY(14px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        dash: 'dash 1.2s ease-out forwards',
        fadeIn: 'fadeIn 0.2s ease',
        rise: 'rise 0.5s ease both',
      },
    },
  },
  plugins: [],
}
