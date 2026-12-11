'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Calendar, LogIn, LayoutDashboard } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BrandWordmark } from '@/components/brand/BrandWordmark'
import { ChangeUIButton } from '@/components/theme/ChangeUIButton'
import { getUser, type StoredUser } from '@/lib/api'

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
  const [currentUser, setCurrentUser] = useState<StoredUser | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    setCurrentUser(getUser())
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-200 safe-top border-b',
          isScrolled
            ? 'bg-ivory/95 backdrop-blur-md shadow-card border-botanical-border'
            : 'bg-ivory/90 backdrop-blur-sm border-botanical-border/70'
        )}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              'flex items-center justify-between transition-all duration-200',
              isScrolled ? 'h-[72px] lg:h-[76px]' : 'h-[76px] lg:h-[84px]'
            )}
          >
            {/* Wordmark */}
            <BrandWordmark size="md" />

            {/* Center Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'group relative px-3.5 py-2 text-[14px] font-medium transition-colors rounded-lg',
                      isActive
                        ? 'text-primary-deep font-semibold'
                        : 'text-dark-text/85 hover:text-primary-deep'
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        'theme-nav-underline absolute left-3.5 right-3.5 bottom-1 h-[2px] bg-primary rounded-full transition-transform duration-200 origin-left',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      )}
                    />
                  </Link>
                )
              })}
            </nav>

            {/* Right Desktop Actions */}
            <div className="hidden xl:flex items-center gap-3">
              <ChangeUIButton />
              {currentUser ? (
                <Link
                  href={['doctor', 'admin', 'assistant', 'owner'].includes(currentUser.role) ? '/doctor' : '/dashboard'}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-semibold text-primary-deep hover:text-primary rounded-xl hover:bg-sage/60 transition-colors min-h-[44px]"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  {['doctor', 'admin', 'assistant', 'owner'].includes(currentUser.role) ? 'Doctor Portal' : 'Dashboard'}
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[14px] font-semibold text-primary-deep hover:text-primary rounded-xl hover:bg-sage/60 transition-colors min-h-[44px]"
                >
                  <LogIn className="w-4 h-4" />
                  Login
                </Link>
              )}
              <Link href="/book" className="btn btn-primary text-[14px] px-5">
                <Calendar className="w-4 h-4 mr-2" />
                Book Consultation
              </Link>
            </div>

            {/* Mobile / Tablet Actions */}
            <div className="flex xl:hidden items-center gap-2">
              <ChangeUIButton compact />
              <Link
                href="/book"
                className="hidden sm:inline-flex btn btn-primary text-[13px] px-4 min-h-[42px]"
              >
                <Calendar className="w-4 h-4 mr-1.5" />
                Book
              </Link>
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="touch-target inline-flex items-center justify-center rounded-xl border border-botanical-border bg-white/80 text-primary-deep hover:bg-sage/50 transition-colors"
                aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Drawer (rendered outside <header> so backdrop-blur does not clip fixed height) */}
      {isMenuOpen && (
        <div className="xl:hidden fixed inset-0 top-[72px] z-40 bg-ivory/98 backdrop-blur-md border-t border-botanical-border overflow-y-auto">
          <nav className="max-w-lg mx-auto px-5 py-6 flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'flex items-center px-4 py-3.5 rounded-2xl text-base font-medium min-h-[48px] transition-colors',
                    isActive
                      ? 'bg-sage text-primary-deep font-semibold'
                      : 'text-dark-text hover:bg-cream'
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
            <div className="mt-4 pt-4 border-t border-botanical-border flex flex-col gap-3">
              <Link href="/login" className="btn btn-secondary w-full">
                <LogIn className="w-4 h-4 mr-2" />
                Patient Login
              </Link>
              <Link href="/book" className="btn btn-primary w-full">
                <Calendar className="w-4 h-4 mr-2" />
                Book Consultation
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
