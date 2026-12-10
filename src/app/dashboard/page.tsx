'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Calendar, Video, FileText, Truck, CreditCard, LogOut, Bell, Clock, CheckCircle } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { StatusPill } from '@/components/ui/ServiceCard'
import {
  API_URL,
  clearSession,
  getLocalAppointments,
  getToken,
  getUser,
  type StoredAppointment,
  type StoredUser,
} from '@/lib/api'

const DEFAULT_APPOINTMENT = {
  id: 'SH-4521',
  mode: 'Video Consultation',
  date: 'December 18, 2026',
  time: '11:00 AM IST',
  status: 'confirmed' as const,
  doctor: 'Dr. S. Hari Rao',
  meetingUrl: 'https://8x8.vc/vpaas-magic-cookie-ca1cdc0845874b5cac19a5976a91e19b/srihari-demo',
}

const PRESCRIPTIONS = [
  { id: 'RX-001', date: 'March 10, 2027', status: 'completed' as const, hasMedicine: true },
  { id: 'RX-002', date: 'February 20, 2027', status: 'completed' as const, hasMedicine: false },
]

const MEDICINE_REQUESTS = [
  { id: 'MR-001', prescription: 'RX-001', status: 'delivered' as const, items: 3 },
]

const PAYMENTS = [
  { id: 'PAY-001', date: 'March 10, 2027', amount: 500, status: 'paid' as const, description: 'Initial Video Consultation' },
  { id: 'PAY-002', date: 'February 20, 2027', amount: 300, status: 'paid' as const, description: 'Follow-up Video' },
]

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<StoredUser | null>(null)
  const [latestApt, setLatestApt] = useState<StoredAppointment | null>(null)

  useEffect(() => {
    setUser(getUser())
    const localApts = getLocalAppointments()
    if (localApts.length > 0) {
      setLatestApt(localApts[0])
    }
    const token = getToken()
    if (token) {
      fetch(`${API_URL}/api/appointments`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.appointments?.length > 0) {
            setLatestApt(data.appointments[0])
          }
        })
        .catch(() => {})
    }
  }, [])

  const nextAppointment = latestApt
    ? {
        id: latestApt.appointment_ref,
        mode: latestApt.mode,
        date: new Date(latestApt.scheduled_at).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
        time: 'Scheduled Slot',
        status: 'confirmed' as const,
        doctor: 'Dr. S. Hari Rao',
        meetingUrl: latestApt.meeting_url || DEFAULT_APPOINTMENT.meetingUrl,
      }
    : DEFAULT_APPOINTMENT

  const handleLogout = () => {
    clearSession()
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-ivory">
      <PublicHeader />
      <main className="pt-24 lg:pt-32 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          {/* Welcome */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-h2 text-dark-text mb-1">
                Welcome back, {user?.full_name || 'Guest'}
              </h1>
              <p className="text-body text-muted">
                {user?.email
                  ? `Signed in as ${user.email}`
                  : "Here's an overview of your health journey with Srihari Homeopathy."}
              </p>
            </div>
            {user ? (
              <Button variant="secondary" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            ) : (
              <Link href="/login" className="btn btn-secondary">
                Sign In
              </Link>
            )}
          </div>

          {/* Next Appointment Card */}
          {nextAppointment && (
            <Card variant="elevated" className="mb-8 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5" />
                    <span className="text-sm font-medium text-primary-foreground/80">
                      Next Appointment ({nextAppointment.id})
                    </span>
                  </div>
                  <h2 className="text-h3 font-heading font-semibold mb-1">
                    {nextAppointment.mode} with {nextAppointment.doctor}
                  </h2>
                  <p className="text-sm text-primary-foreground/80">
                    {nextAppointment.date} • {nextAppointment.time}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <a
                    href={nextAppointment.meetingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary border-primary-foreground text-primary-foreground hover:bg-white/10"
                  >
                    <Video className="w-4 h-4 mr-2" />
                    Join Video Call
                  </a>
                  <Link href="/appointments" className="btn btn-tertiary text-primary-foreground hover:underline">
                    View Details
                  </Link>
                </div>
              </div>
            </Card>
          )}

          {/* Quick Actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {[
              { icon: Calendar, label: 'Book New', href: '/book', color: 'bg-primary' },
              { icon: FileText, label: 'Prescriptions', href: '/prescriptions', color: 'bg-blue-600' },
              { icon: Truck, label: 'Medicines', href: '/medicines', color: 'bg-green-600' },
              { icon: CreditCard, label: 'Payments', href: '/payments', color: 'bg-amber-600' },
            ].map((action) => (
              <Link key={action.label} href={action.href}>
                <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                    <action.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm font-medium text-dark-text">{action.label}</p>
                </Card>
              </Link>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Prescriptions */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-h3 font-heading font-semibold text-dark-text">Recent Prescriptions</h2>
                <Link href="/prescriptions" className="text-sm text-primary hover:underline">View All</Link>
              </div>
              <div className="space-y-3">
                {PRESCRIPTIONS.map((rx) => (
                  <div key={rx.id} className="flex items-center justify-between p-3 bg-sage/30 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-dark-text">{rx.id}</p>
                      <p className="text-xs text-muted">{rx.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusPill status={rx.status} />
                      {rx.hasMedicine && <Truck className="w-4 h-4 text-muted" />}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Medicine Requests */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-h3 font-heading font-semibold text-dark-text">Medicine Requests</h2>
                <Link href="/medicines" className="text-sm text-primary hover:underline">View All</Link>
              </div>
              <div className="space-y-3">
                {MEDICINE_REQUESTS.map((mr) => (
                  <div key={mr.id} className="flex items-center justify-between p-3 bg-sage/30 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-dark-text">{mr.id}</p>
                      <p className="text-xs text-muted">{mr.items} items from {mr.prescription}</p>
                    </div>
                    <StatusPill status={mr.status} />
                  </div>
                ))}
              </div>
            </Card>

            {/* Payment History */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-h3 font-heading font-semibold text-dark-text">Payment History</h2>
                <Link href="/payments" className="text-sm text-primary hover:underline">View All</Link>
              </div>
              <div className="space-y-3">
                {PAYMENTS.map((p) => (
                  <div key={p.id} className="flex items-center justify-between p-3 bg-sage/30 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-dark-text">{p.description}</p>
                      <p className="text-xs text-muted">{p.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-dark-text">₹{p.amount}</p>
                      <StatusPill status={p.status} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Reminders */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-h3 font-heading font-semibold text-dark-text">Reminders & Notifications</h2>
                <Bell className="w-5 h-5 text-muted" />
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                  <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-dark-text">Upcoming Follow-up</p>
                    <p className="text-xs text-muted">Schedule your follow-up after consultation</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-dark-text">Welcome!</p>
                    <p className="text-xs text-muted">Complete your profile for a better experience</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
