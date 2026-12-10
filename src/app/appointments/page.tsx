import Link from 'next/link'
import { Calendar, Video, Clock, ArrowLeft, Plus } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'

const APPOINTMENTS = [
  {
    id: 'APT-001',
    mode: 'Video Consultation',
    doctor: 'Dr. S. Hari Rao',
    date: '2026-12-18',
    time: '10:30 AM',
    status: 'Confirmed',
  },
  {
    id: 'APT-000',
    mode: 'Initial Video Consultation',
    doctor: 'Dr. S. Hari Rao',
    date: '2026-11-28',
    time: '04:00 PM',
    status: 'Completed',
  },
]

export default function AppointmentsPage() {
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
            {APPOINTMENTS.map((apt) => (
              <Card key={apt.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center shrink-0">
                    <Video className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-h3 font-semibold text-dark-text">{apt.mode}</h2>
                      <span className={`pill ${apt.status === 'Confirmed' ? 'pill-success' : 'pill-info'}`}>
                        {apt.status}
                      </span>
                    </div>
                    <p className="text-small text-muted">{apt.doctor} • {apt.id}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-dark-text">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-primary" />
                        {apt.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-4 h-4 text-primary" />
                        {apt.time}
                      </span>
                    </div>
                  </div>
                </div>
                {apt.status === 'Confirmed' && (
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
