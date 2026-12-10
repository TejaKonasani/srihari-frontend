'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Video, Clock, Calendar, ArrowLeft, ShieldCheck } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { API_URL } from '@/lib/api'

interface RoomStatus {
  appointment_ref: string
  mode: string
  status: string
  scheduled_at: string
  duration_minutes: number
  can_join: boolean
  minutes_until_start: number
  meeting_url?: string
}

export default function ConsultationRoomPage() {
  const params = useParams()
  const ref = String(params?.ref || '')
  const [room, setRoom] = useState<RoomStatus | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!ref) return
    fetch(`${API_URL}/api/appointments/public/${encodeURIComponent(ref)}`)
      .then(async (r) => {
        const data = await r.json().catch(() => ({}))
        if (!r.ok) {
          setError(data.error || 'Consultation room not found')
          return
        }
        setRoom(data)
      })
      .catch(() => setError('Unable to check consultation room status'))
      .finally(() => setLoading(false))
  }, [ref])

  const formattedTime = room?.scheduled_at
    ? new Date(room.scheduled_at).toLocaleString('en-IN', {
        dateStyle: 'full',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata',
      })
    : ''

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-[76px] lg:pt-[84px]">
        <BotanicalBackground intensity="calm" className="min-h-[calc(100vh-84px)] flex items-center justify-center py-12">
          <div className="max-w-lg w-full px-4">
            <div className="card bg-white/95 p-6 sm:p-8 text-center space-y-5 shadow-card-hover">
              {loading ? (
                <p className="text-body text-muted">Checking consultation schedule...</p>
              ) : error ? (
                <>
                  <h1 className="text-h2 text-primary-deep">Room Unavailable</h1>
                  <p className="text-body text-muted">{error}</p>
                  <Link href="/dashboard" className="btn btn-primary">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Dashboard
                  </Link>
                </>
              ) : room?.can_join && room.meeting_url ? (
                <>
                  <div className="w-16 h-16 bg-sage rounded-full flex items-center justify-center mx-auto text-primary">
                    <Video className="w-8 h-8" />
                  </div>
                  <h1 className="text-h2 text-primary-deep">Your Consultation Room is Open</h1>
                  <p className="text-small text-muted">
                    Appointment <strong>#{room.appointment_ref}</strong> &bull; {formattedTime} IST
                  </p>
                  <a
                    href={room.meeting_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary w-full"
                  >
                    <Video className="w-4 h-4 mr-2" />
                    Join Jitsi Consultation Now
                  </a>
                  <Link href="/dashboard" className="btn btn-secondary w-full">
                    Return to Dashboard
                  </Link>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 bg-champagne/60 rounded-full flex items-center justify-center mx-auto text-primary-deep">
                    <Clock className="w-8 h-8" />
                  </div>
                  <h1 className="text-h2 text-primary-deep">Meeting Scheduled</h1>
                  <p className="text-body text-dark-text">
                    This consultation room is scheduled for{' '}
                    <strong>{formattedTime} IST</strong>.
                  </p>
                  <p className="text-small text-muted">
                    For your privacy and security, the consultation link opens 15 minutes before the scheduled date and time. Please return at that time.
                  </p>
                  <div className="p-3.5 rounded-2xl bg-sage/45 text-xs text-primary-deep flex items-center justify-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                    <span>Appointment #{room?.appointment_ref} ({room?.mode})</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Link href="/dashboard" className="btn btn-primary flex-1">
                      <Calendar className="w-4 h-4 mr-2" />
                      Go to Dashboard
                    </Link>
                    <Link href="/appointments" className="btn btn-secondary flex-1">
                      My Appointments
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </BotanicalBackground>
      </main>
      <PublicFooter />
    </div>
  )
}
