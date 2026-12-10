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
          DEFAULT: '#164D38',
          deep: '#123D2B',
          dark: '#103B2C',
          foreground: '#FFF9EF',
        },
        secondary: {
          DEFAULT: '#E8EEDC',
          foreground: '#172D25',
        },
        accent: {
          DEFAULT: '#C7D9B5',
          olive: '#819B70',
          champagne: '#F2DFC3',
          foreground: '#172D25',
        },
        ivory: '#FFF9EF',
        cream: '#F8F2E7',
        sage: '#E8EEDC',
        'fresh-sage': '#C7D9B5',
        'olive-sage': '#819B70',
        champagne: '#F2DFC3',
        'dark-text': '#172D25',
        'botanical-border': '#E4E5D9',
        muted: {
          DEFAULT: '#5F6D62',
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
        card: '20px',
      },
      boxShadow: {
        card: '0 8px 30px rgba(18, 61, 43, 0.06)',
        'card-hover': '0 14px 36px rgba(18, 61, 43, 0.11)',
        btn: '0 6px 18px rgba(22, 77, 56, 0.22)',
      },
    },
  },
  plugins: [],
}
