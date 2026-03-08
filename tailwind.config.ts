import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy:    '#0c1731',
        rust:    '#b8694e',
        cream:   '#f5f0ea',
        surface: '#ede8e2',
        muted:   '#7d7872',
        border:  '#ddd8d2',
      },
      fontFamily: {
        display: ['Forum', 'Georgia', 'serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
