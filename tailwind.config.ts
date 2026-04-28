import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',
        secondary: '#8b5cf6',
        accent: '#f472b6',
        dark: '#1e1b4b',
      },
      fontFamily: {
        sans: ['var(--font-chinese)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
