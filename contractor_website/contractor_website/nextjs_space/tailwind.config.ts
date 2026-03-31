import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1a2e3b',
          light: '#2a4a5c',
          dark: '#0f1c24',
        },
        accent: {
          DEFAULT: '#4a7c59',
          light: '#5a9469',
          dark: '#3a6449',
        },
        neutral: {
          dark: '#2c3e50',
          gray: '#6b7c8a',
          light: '#f8fafc',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
