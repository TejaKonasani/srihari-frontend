'use client'

import Link from 'next/link'
import { Clock, ArrowRight } from 'lucide-react'
import { cn, formatCurrency } from '@/lib/utils'

interface ServiceCardProps {
  title: string
  description: string
  duration: number
  price: number
  icon: React.ReactNode
  href?: string
  featured?: boolean
  eligible?: boolean
  variant?: 'video' | 'audio' | 'followup' | 'in-person' | string
}

export function ServiceCard({
  title,
  description,
  duration,
  price,
  icon,
  href = '/book',
  featured = false,
  eligible = true,
  variant,
}: ServiceCardProps) {
  return (
    <div
      data-service-variant={variant}
      className={cn(
        'card-interactive relative flex flex-col h-full',
        featured && 'border-primary/40 bg-gradient-to-b from-[#FFFDF8] to-sage/30',
        !eligible && 'opacity-70'
      )}
    >
      {featured && (
        <span className="service-badge absolute -top-3 right-6 px-3 py-1 rounded-full text-xs font-bold bg-primary text-white shadow-sm">
          Most Popular
        </span>
      )}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="w-12 h-12 rounded-2xl bg-sage flex items-center justify-center text-primary shrink-0">
          {icon}
        </div>
        {!eligible && (
          <span className="pill pill-info">Unavailable</span>
        )}
      </div>

      <h3 className="text-h3 text-primary-deep mb-2">{title}</h3>
      <p className="text-small text-muted mb-5 flex-1">{description}</p>

      <div className="flex items-center justify-between pt-4 border-t border-botanical-border mb-4">
        <span className="inline-flex items-center gap-1.5 text-sm text-muted">
          <Clock className="w-4 h-4 text-primary" />
          {duration} min
        </span>
        <span className="text-2xl font-heading font-bold text-primary-deep">
          {formatCurrency(price)}
        </span>
      </div>

      {eligible ? (
        <Link href={href} className="service-cta btn btn-primary w-full group">
          Book Consultation
          <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      ) : (
        <button type="button" disabled className="btn bg-sage text-muted w-full">
          Currently Unavailable
        </button>
      )}
    </div>
  )
}

export function StatusPill({
  status,
}: {
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'paid' | 'delivered' | 'cash_pending'
}) {
  const styles: Record<string, string> = {
    pending: 'pill-warning',
    cash_pending: 'pill-warning',
    confirmed: 'pill-success',
    completed: 'pill-success',
    paid: 'pill-success',
    delivered: 'pill-success',
    cancelled: 'pill-error',
  }

  const labels: Record<string, string> = {
    pending: 'Pending',
    cash_pending: 'Cash Pending',
    confirmed: 'Confirmed',
    completed: 'Completed',
    paid: 'Paid',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  }

  return (
    <span className={cn('pill', styles[status] || 'pill-info')}>
      {labels[status] || status}
    </span>
  )
}
