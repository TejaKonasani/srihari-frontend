'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Calendar, Video, Clock, ArrowLeft, Plus } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'
import { API_URL, getLocalAppointments, getToken } from '@/lib/api'

interface AppointmentRow {
  id: string
  ref: string
  mode: string
  doctor: string
  date: string
  status: string
  paymentStatus?: string
  meetingUrl?: string
}

const DEFAULT_APPOINTMENTS: AppointmentRow[] = [
  {
    id: 'APT-001',
    ref: 'SH-4521',
    mode: 'Video Consultation',
    doctor: 'Dr. S. Hari Rao',
    date: '2026-12-18',
    status: 'Confirmed',
  },
]

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<AppointmentRow[]>(DEFAULT_APPOINTMENTS)

  useEffect(() => {
    const mapItems = (items: ReturnType<typeof getLocalAppointments>): AppointmentRow[] =>
      items.map((a) => ({
        id: a.id,
        ref: a.appointment_ref,
        mode: a.mode,
        doctor: 'Dr. S. Hari Rao',
        date: new Date(a.scheduled_at).toLocaleDateString('en-IN'),
        status: a.status === 'confirmed' ? 'Confirmed' : a.status,
        paymentStatus: a.payment_status,
        meetingUrl: a.meeting_url,
      }))

    const local = getLocalAppointments()
    if (local.length > 0) {
      setAppointments([...mapItems(local), ...DEFAULT_APPOINTMENTS])
    }

    const token = getToken()
    if (token) {
      fetch(`${API_URL}/api/appointments`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.appointments?.length > 0) {
            setAppointments([...mapItems(data.appointments), ...DEFAULT_APPOINTMENTS])
          }
        })
        .catch(() => {})
    }
  }, [])

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-24 lg:pt-32 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <Link href="/dashboard" className="text-sm text-primary hover:underline inline-flex items-center gap-1 mb-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Link>
              <h1 className="text-h1 text-dark-text">My Appointments</h1>
            </div>
            <Link href="/book" className="btn btn-primary">
              <Plus className="w-4 h-4 mr-1.5" />
              Book New Consultation
            </Link>
          </div>

          <div className="space-y-4">
            {appointments.map((apt) => (
              <Card key={apt.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center shrink-0">
                    <Video className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h2 className="text-h3 font-semibold text-dark-text">{apt.mode}</h2>
                      <span className="pill pill-success">{apt.status}</span>
                      {apt.paymentStatus && (
                        <span className={`pill ${apt.paymentStatus === 'cash_pending' ? 'pill-warning' : 'pill-info'}`}>
                          {apt.paymentStatus === 'cash_pending' ? 'Cash Pending' : 'Paid'}
                        </span>
                      )}
                    </div>
                    <p className="text-small text-muted">{apt.doctor} • {apt.ref}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-dark-text">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-primary" />
                        {apt.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-4 h-4 text-primary" />
                        Scheduled Slot
                      </span>
                    </div>
                  </div>
                </div>
                {apt.meetingUrl ? (
                  <a
                    href={apt.meetingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <Video className="w-4 h-4 mr-2" />
                    Join Video
                  </a>
                ) : (
                  <Link href="/book" className="btn btn-secondary">
                    Reschedule
                  </Link>
                )}
              </Card>
            ))}
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
