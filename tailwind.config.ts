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
          900: '#0A0806',
          800: '#141210',
        },
        ivory: {
          DEFAULT: '#f5f0e8',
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
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config
