import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, DM_Serif_Display, Manrope } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme/ThemeProvider'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-dm-serif',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Dr. Srihari's Homeopathy & Wellness — Thoughtful Care, Naturally",
  description:
    'Online homeopathic consultations, made simple. Personalized constitutional care with Dr. Srihari.',
  keywords:
    'homeopathy, homeopathic doctor, Hyderabad, online consultation, video consultation, natural wellness',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#164D38',
}

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('srihari_ui_theme');if(t){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${dmSerif.variable} ${manrope.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-body antialiased bg-ivory text-dark-text selection:bg-sage selection:text-primary-deep">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
