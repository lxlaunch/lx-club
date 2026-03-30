import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-serif)'],
        sans: ['var(--font-sans)'],
      },
      colors: {
        charcoal: {
          DEFAULT: '#1a1a1a',
          900: '#0A0806',
          800: '#141210',
          700: '#1E1C18',
          600: '#2A2722',
        },
        ivory: {
          DEFAULT: '#f5f0e8',
          50: '#faf8f4',
          100: '#f5f0e8',
          200: '#ebe3d5',
          300: '#d9cdb8',
        },
        parchment: {
          DEFAULT: '#EDE8DC',
          dark: '#E0D9CB',
          text: '#1C1A17',
          muted: '#7A756E',
        },
        brass: {
          DEFAULT: '#B87333',
          light: '#d4b88c',
          dark: '#8a6f4e',
        },
        copper: {
          DEFAULT: '#B87333',
          light: '#d4915c',
          dark: '#8a5226',
        },
        forest: {
          DEFAULT: '#1A2E24',
          light: '#243D30',
          dark: '#111F18',
        },
        stone: {
          DEFAULT: '#9a948a',
          light: '#b5afa5',
          dark: '#6e6a62',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'subtle-pulse': 'subtlePulse 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        subtlePulse: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
}
export default config
