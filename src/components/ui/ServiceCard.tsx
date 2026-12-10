'use client'

import Link from 'next/link'
import { Video, Headphones, MapPin, Clock, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/lib/utils'

export interface Service {
  id: string
  title: string
  description: string
  mode: 'video' | 'audio' | 'in-person'
  duration: number // minutes
  price: number
  eligible: boolean
  disclaimer: string
}

const MODE_ICONS = {
  video: Video,
  audio: Headphones,
  'in-person': MapPin,
}

export function ServiceCard({ service }: { service: Service }) {
  const Icon = MODE_ICONS[service.mode]

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-200">
      <CardContent className="flex-1">
        <div className="flex items-start justify-between mb-3">
          <div className="w-10 h-10 rounded-lg bg-sage flex items-center justify-center">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          <span className="text-lg font-bold text-primary">
            {formatCurrency(service.price)}
          </span>
        </div>
        <h3 className="text-h3 font-heading font-semibold text-dark-text mb-2">
          {service.title}
        </h3>
        <p className="text-small text-muted mb-4">{service.description}</p>
        <div className="flex items-center gap-2 text-sm text-muted">
          <Clock className="w-4 h-4" />
          <span>{service.duration} min</span>
        </div>
        {!service.eligible && (
          <p className="mt-3 text-xs text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg">
            Currently unavailable
          </p>
        )}
      </CardContent>
      <CardFooter className="flex-col sm:flex-row gap-3">
        <p className="text-xs text-muted flex-1">{service.disclaimer}</p>
        <Button
          variant={service.eligible ? 'primary' : 'secondary'}
          disabled={!service.eligible}
          asChild
        >
          <Link href={`/book?mode=${service.mode}`}>
            Book Now
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

export function StatusPill({ status }: { status: 'confirmed' | 'pending' | 'cancelled' | 'completed' | 'paid' | 'refunded' }) {
  const styles = {
    confirmed: 'bg-green-100 text-green-800',
    pending: 'bg-amber-100 text-amber-800',
    cancelled: 'bg-red-100 text-red-800',
    completed: 'bg-blue-100 text-blue-800',
    paid: 'bg-green-100 text-green-800',
    refunded: 'bg-gray-100 text-gray-800',
  }
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}
