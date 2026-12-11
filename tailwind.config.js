/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--color-primary)',
          deep: 'var(--color-primary-deep)',
          dark: 'var(--color-primary-dark)',
          foreground: 'var(--color-primary-fg)',
        },
        secondary: {
          DEFAULT: 'var(--color-bg-alt)',
          foreground: 'var(--color-text)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          olive: 'var(--color-olive)',
          champagne: 'var(--color-champagne)',
          foreground: 'var(--color-text)',
        },
        ivory: 'var(--color-bg)',
        cream: 'var(--color-bg-alt)',
        sage: 'var(--color-sage)',
        'fresh-sage': 'var(--color-accent)',
        'olive-sage': 'var(--color-olive)',
        champagne: 'var(--color-champagne)',
        'dark-text': 'var(--color-text)',
        'botanical-border': 'var(--color-border)',
        muted: {
          DEFAULT: 'var(--color-text-muted)',
          foreground: '#FFFFFF',
        },
      },
      fontFamily: {
        brand: ['var(--font-cormorant)', 'Georgia', 'serif'],
        heading: ['var(--font-dm-serif)', 'Georgia', 'serif'],
        body: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
      },
      screens: {
        xs: '320px',
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
      borderRadius: {
        card: 'var(--radius-card)',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        'card-hover': 'var(--shadow-card-hover)',
        btn: 'var(--shadow-btn)',
      },
    },
  },
  plugins: [],
}
