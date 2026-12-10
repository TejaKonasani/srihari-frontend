import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  })
}

export function formatCurrency(amount: number | undefined | null): string {
  return `₹${Number(amount ?? 0).toLocaleString('en-IN')}`
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validatePhone(phone: string): boolean {
  return /^[6-9]\d{9}$/.test(phone.replace(/\D/g, ''))
}

export function truncate(text: string, length: number): string {
  return text.length > length ? `${text.slice(0, length)}...` : text
}

export function getDeviceType(): 'mobile' | 'tablet' | 'laptop' | 'tv' {
  if (typeof window === 'undefined') return 'laptop'
  const width = window.innerWidth
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  if (width < 2560) return 'laptop'
  return 'tv'
}

export const DEVICE_SIZES = {
  mobile: { min: 320, max: 767, label: 'Mobile' },
  tablet: { min: 768, max: 1023, label: 'Tablet' },
  laptop: { min: 1024, max: 2559, label: 'Laptop' },
  tv: { min: 2560, max: 9999, label: 'TV / 4K' },
} as const

export function getResponsiveClasses(base: string, mobile: string, tablet: string, desktop: string, tv: string = ''): string {
  return `${base} ${mobile} md:${tablet} lg:${desktop} ${tv ? `2xl:${tv}` : ''}`.trim()
}
