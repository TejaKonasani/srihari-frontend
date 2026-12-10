'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Video, Headphones, Clock, Calendar, ArrowLeft, ShieldCheck, ExternalLink } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { API_URL, getToken, getUser } from '@/lib/api'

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
  const [userRole, setUserRole] = useState<string>('patient')

  useEffect(() => {
    if (!ref) return
    const u = getUser()
    if (u?.role) setUserRole(u.role)
    const token = getToken()
    fetch(`${API_URL}/api/appointments/public/${encodeURIComponent(ref)}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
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

  const isAudioOnly = room?.mode === 'audio'
  const embedUrl = room?.meeting_url
    ? `${room.meeting_url}#config.startWithVideoMuted=${isAudioOnly ? 'true' : 'false'}&config.prejoinPageEnabled=true`
    : ''
  const backHref = ['doctor', 'admin', 'owner'].includes(userRole) ? '/doctor' : '/dashboard'

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-[76px] lg:pt-[84px]">
        <BotanicalBackground intensity="calm" className="min-h-[calc(100vh-84px)] flex items-center justify-center py-8 sm:py-12">
          <div className={room?.can_join && embedUrl ? 'max-w-5xl w-full px-4' : 'max-w-lg w-full px-4'}>
            <div className="card bg-white/95 p-6 sm:p-8 text-center space-y-5 shadow-card-hover">
              {loading ? (
                <p className="text-body text-muted">Checking consultation schedule...</p>
              ) : error ? (
                <>
                  <h1 className="text-h2 text-primary-deep">Room Unavailable</h1>
                  <p className="text-body text-muted">{error}</p>
                  <Link href={backHref} className="btn btn-primary">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Portal
                  </Link>
                </>
              ) : room?.can_join && embedUrl ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 text-left">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 bg-sage rounded-2xl flex items-center justify-center text-primary shrink-0">
                        {isAudioOnly ? <Headphones className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                      </div>
                      <div>
                        <h1 className="text-h3 text-primary-deep capitalize">
                          {room.mode} Consultation Room (#{room.appointment_ref})
                        </h1>
                        <p className="text-xs text-muted">
                          {formattedTime} IST &bull; {isAudioOnly ? 'Audio-only mode' : 'Video & Audio mode'}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={room.meeting_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary text-xs px-3 min-h-[40px]"
                      >
                        <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                        Open in New Tab
                      </a>
                      <Link href={backHref} className="btn btn-primary text-xs px-3 min-h-[40px]">
                        Return to Portal
                      </Link>
                    </div>
                  </div>

                  {/* Embedded Jitsi Consultation inside the website */}
                  <div className="w-full rounded-[18px] overflow-hidden border border-botanical-border bg-primary-dark">
                    <iframe
                      src={embedUrl}
                      title={`Consultation Room ${room.appointment_ref}`}
                      allow="camera; microphone; fullscreen; display-capture; autoplay"
                      className="w-full h-[460px] sm:h-[540px] border-0"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 bg-champagne/60 rounded-full flex items-center justify-center mx-auto text-primary-deep">
                    <Clock className="w-8 h-8" />
                  </div>
                  <h1 className="text-h2 text-primary-deep">Meeting Scheduled</h1>
                  <p className="text-body text-dark-text">
                    This {room?.mode} consultation room is scheduled for{' '}
                    <strong>{formattedTime} IST</strong>.
                  </p>
                  <p className="text-small text-muted">
                    For your privacy and security, the consultation room opens inside this page 15 minutes before the scheduled date and time.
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
