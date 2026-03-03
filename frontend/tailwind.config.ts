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
        primary: {
          DEFAULT: '#DA0018',
          hover: '#B80014',
        },
        ink: {
          DEFAULT: '#031527',
          muted: '#4A5568',
        },
        soft: '#F8FAFC',
        line: '#E2E8F0',
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
      },
      maxWidth: {
        site: '1200px',
      },
      fontSize: {
        'h1-desktop': ['76px', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'h1-mobile': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h2-desktop': ['40px', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'h2-mobile': ['30px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'body-lg': ['19px', { lineHeight: '1.7' }],
      },
      spacing: {
        section: '96px',
      },
      borderRadius: {
        card: '6px',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(3 21 39 / 0.06), 0 1px 2px -1px rgb(3 21 39 / 0.06)',
        'card-hover': '0 4px 12px 0 rgb(3 21 39 / 0.10), 0 2px 4px -2px rgb(3 21 39 / 0.06)',
      },
    },
  },
  plugins: [],
}

export default config
