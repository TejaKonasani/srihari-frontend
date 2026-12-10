'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Calendar, User, LogIn, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Doctor' },
  { href: '/services', label: 'Services' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/articles', label: 'Health Articles' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/contact', label: 'Contact' },
]

export default function PublicHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-200 safe-top',
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm'
          : 'bg-white'
      )}
    >
      {/* Top utility strip - hidden on mobile */}
      <div className="hidden lg:block bg-primary text-primary-foreground text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center">
          <span>Mon–Sat 09:00–18:00 IST</span>
          <div className="flex gap-4">
            <a href="mailto:hello@srihari-demo.example" className="hover:underline">hello@srihari-demo.example</a>
            <span>Online-first consultations</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-heading font-bold text-lg lg:text-xl">S</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-heading font-bold text-dark-text text-sm lg:text-base leading-tight">Srihari Homeopathy</p>
              <p className="text-xs text-muted">Dr. S. Hari Rao • BHMS</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                  pathname === link.href
                    ? 'text-primary bg-primary/5'
                    : 'text-dark-text hover:text-primary hover:bg-sage/50'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden xl:flex items-center gap-3">
            <Link href="/login" className="btn btn-tertiary">
              <LogIn className="w-4 h-4 mr-1" />
              Login
            </Link>
            <Link href="/book" className="btn btn-primary">
              <Calendar className="w-4 h-4 mr-1.5" />
              Book Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="xl:hidden btn touch-target p-2"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="xl:hidden fixed inset-0 z-40 bg-black/50" onClick={() => setIsMenuOpen(false)}>
          <nav
            className="absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl p-6 overflow-y-auto safe-top safe-bottom"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-8">
              <span className="font-heading font-bold text-lg">Menu</span>
              <button onClick={() => setIsMenuOpen(false)} className="btn p-2" aria-label="Close menu">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'block px-4 py-3 rounded-lg text-base font-medium transition-colors',
                    pathname === link.href
                      ? 'text-primary bg-primary/5'
                      : 'text-dark-text hover:bg-sage/50'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-dark-text/10 space-y-3">
              <Link href="/login" className="btn btn-secondary w-full">
                <LogIn className="w-4 h-4 mr-2" />
                Login
              </Link>
              <Link href="/book" className="btn btn-primary w-full">
                <Calendar className="w-4 h-4 mr-2" />
                Book Consultation
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
