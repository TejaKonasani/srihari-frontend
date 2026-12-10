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
          DEFAULT: '#174C47',
          foreground: '#F7FAF8',
        },
        secondary: {
          DEFAULT: '#DDEBE5',
          foreground: '#193633',
        },
        accent: {
          DEFAULT: '#B8D7C7',
          foreground: '#193633',
        },
        ivory: '#F7FAF8',
        sage: '#DDEBE5',
        'dark-text': '#193633',
        muted: {
          DEFAULT: '#5B716D',
          foreground: '#FFFFFF',
        },
      },
      fontFamily: {
        heading: ['var(--font-manrope)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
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
        card: '16px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(23, 76, 71, 0.08)',
      },
    },
  },
  plugins: [],
}
