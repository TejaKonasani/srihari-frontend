'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Calendar,
  Video,
  FileText,
  Truck,
  CreditCard,
  LogOut,
  Bell,
  Clock,
  CheckCircle,
  MapPin,
  KeyRound,
  Download,
  RefreshCw,
} from 'lucide-react'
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
  saveLocalAppointment,
  setSession,
  type StoredAppointment,
  type StoredUser,
} from '@/lib/api'

function openPrintablePrescription(apt: StoredAppointment) {
  if (!apt.prescription) return
  const w = window.open('', '_blank', 'width=720,height=840')
  if (!w) return
  w.document.write(`<!doctype html><html><head><title>Prescription ${apt.prescription.id}</title>
    <style>body{font-family:Georgia,serif;padding:40px;color:#172D25;background:#FFF9EF;}
    h1{color:#123D2B;margin-bottom:4px;} .sub{color:#5F6D62;font-size:12px;letter-spacing:2px;text-transform:uppercase;}
    .box{background:#fff;border:1px solid #E4E5D9;border-radius:14px;padding:24px;margin-top:24px;}
    li{margin-bottom:8px;}</style></head><body>
    <h1>Dr. Srihari's</h1><div class="sub">Homeopathy &amp; Wellness</div>
    <div class="box">
      <p><strong>Prescription ID:</strong> ${apt.prescription.id} &nbsp;|&nbsp; <strong>Appointment:</strong> #${apt.appointment_ref}</p>
      <p><strong>Patient:</strong> ${apt.patient_name || 'Patient'} &nbsp;|&nbsp; <strong>Date:</strong> ${new Date(apt.prescription.signed_at).toLocaleDateString('en-IN')}</p>
      <hr/>
      <h3>Prescribed Remedies</h3>
      <ul>${apt.prescription.remedies.map((r) => `<li>${r}</li>`).join('')}</ul>
      <p><strong>Instructions:</strong> ${apt.prescription.notes}</p>
      ${apt.followup ? `<p><strong>Recommended Follow-up:</strong> ${apt.followup.message}</p>` : ''}
      <p style="margin-top:32px;"><strong>Signed by:</strong> ${apt.prescription.signed_by}</p>
    </div>
    <script>window.onload=function(){window.print();}</script>
  </body></html>`)
  w.document.close()
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<StoredUser | null>(null)
  const [appointments, setAppointments] = useState<StoredAppointment[]>([])
  const [newPassword, setNewPassword] = useState('')
  const [pwMessage, setPwMessage] = useState('')
  const [pwLoading, setPwLoading] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const magicToken = params.get('magic')

    const loadData = (activeToken: string | null) => {
      const localApts = getLocalAppointments()
      if (localApts.length > 0) setAppointments(localApts)
      if (activeToken) {
        fetch(`${API_URL}/api/appointments`, {
          headers: { Authorization: `Bearer ${activeToken}` },
        })
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (data?.appointments?.length > 0) {
              setAppointments(data.appointments)
              data.appointments.forEach((a: StoredAppointment) => saveLocalAppointment(a))
            }
          })
          .catch(() => {})
      }
    }

    if (magicToken) {
      fetch(`${API_URL}/api/auth/magic`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: magicToken }),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.user && data?.token) {
            setSession(data.user, data.token)
            setUser(data.user)
            loadData(data.token)
            window.history.replaceState({}, '', '/dashboard')
          } else {
            setUser(getUser())
            loadData(getToken())
          }
        })
        .catch(() => {
          setUser(getUser())
          loadData(getToken())
        })
    } else {
      setUser(getUser())
      loadData(getToken())
    }
  }, [])

  const activeApt = appointments.find((a) => a.status !== 'cancelled' && a.status !== 'completed') || appointments[0]
  const completedWithRx = appointments.filter((a) => a.prescription)

  const handleLogout = () => {
    clearSession()
    router.push('/login')
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setPwMessage('')
    const token = getToken()
    if (!token) {
      setPwMessage('Please sign in first.')
      return
    }
    setPwLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/auth/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ new_password: newPassword }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setPwMessage('Password updated successfully.')
        setNewPassword('')
      } else {
        setPwMessage(data.error || 'Could not update password.')
      }
    } finally {
      setPwLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-[76px] lg:pt-[84px] pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-h2 text-primary-deep mb-1">
                Welcome back, {user?.full_name || 'Guest'}
              </h1>
              <p className="text-body text-muted">
                {user?.email
                  ? `Signed in as ${user.phone || user.email}`
                  : "Here's an overview of your health journey with Dr. Srihari's Homeopathy & Wellness."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link href="/staff" className="btn btn-tertiary text-xs">
                Doctor / Staff Console
              </Link>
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
          </div>

          {/* Upcoming / Latest Appointment Card */}
          {activeApt ? (
            <Card variant="elevated" className="mb-8 bg-gradient-to-r from-primary to-primary-dark text-ivory border-0">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5 text-fresh-sage" />
                    <span className="text-sm font-medium text-ivory/85">
                      {activeApt.status === 'completed' ? 'Latest Consultation' : 'Upcoming Appointment'} (#{activeApt.appointment_ref})
                    </span>
                  </div>
                  <h2 className="text-h3 font-heading font-semibold text-ivory mb-1 capitalize">
                    {activeApt.mode} Consultation with Dr. S. Hari Rao
                  </h2>
                  <p className="text-sm text-ivory/85">
                    {new Date(activeApt.scheduled_at).toLocaleString('en-IN', {
                      dateStyle: 'full',
                      timeStyle: 'short',
                      timeZone: 'Asia/Kolkata',
                    })}{' '}
                    IST
                  </p>
                  {activeApt.mode === 'in-person' && (
                    <p className="text-xs text-champagne mt-2 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 shrink-0" />
                      Arrive 30 minutes early at MyScape MEA, Financial District, Hyderabad 500032
                    </p>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  {activeApt.mode !== 'in-person' && activeApt.portal_room_path && activeApt.status !== 'completed' && (
                    <Link
                      href={activeApt.portal_room_path}
                      className="btn bg-ivory text-primary-deep hover:bg-champagne"
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Consultation Room
                    </Link>
                  )}
                  <Link href="/appointments" className="btn btn-tertiary text-ivory hover:underline">
                    Manage Appointments
                  </Link>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-h3 text-primary-deep mb-1">No Upcoming Appointments</h2>
                <p className="text-small text-muted">
                  Book an online video, audio, or in-person consultation with Dr. S. Hari Rao.
                </p>
              </div>
              <Link href="/book" className="btn btn-primary">
                Book Consultation
              </Link>
            </Card>
          )}

          {/* Quick Actions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
            {[
              { icon: Calendar, label: 'Book New', href: '/book' },
              { icon: Clock, label: 'Appointments', href: '/appointments' },
              { icon: FileText, label: 'Prescriptions', href: '/prescriptions' },
              { icon: CreditCard, label: 'Payments', href: '/payments' },
            ].map((action) => (
              <Link key={action.label} href={action.href}>
                <Card className="text-center hover:-translate-y-1 hover:shadow-card-hover transition-all cursor-pointer h-full">
                  <div className="w-12 h-12 bg-sage rounded-2xl flex items-center justify-center mx-auto mb-3 text-primary">
                    <action.icon className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-semibold text-primary-deep">{action.label}</p>
                </Card>
              </Link>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Prescriptions & Follow-up */}
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-h3 text-primary-deep">Prescriptions &amp; Follow-ups</h2>
                <Link href="/appointments" className="text-sm text-primary font-semibold hover:underline">
                  View All
                </Link>
              </div>
              {completedWithRx.length === 0 ? (
                <p className="text-small text-muted py-4">
                  Once your consultation is completed, your signed prescription PDF and any follow-up recommendation will appear here.
                </p>
              ) : (
                <div className="space-y-3">
                  {completedWithRx.map((apt) => (
                    <div key={apt.id} className="p-4 bg-sage/35 rounded-2xl border border-botanical-border space-y-2.5">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-bold text-primary-deep">
                            {apt.prescription?.id} &bull; #{apt.appointment_ref}
                          </p>
                          <p className="text-xs text-muted">
                            Signed by {apt.prescription?.signed_by}
                          </p>
                        </div>
                        <StatusPill status="completed" />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant="secondary"
                          onClick={() => openPrintablePrescription(apt)}
                          className="text-xs px-3 min-h-[38px]"
                        >
                          <Download className="w-3.5 h-3.5 mr-1.5" />
                          Download Prescription PDF
                        </Button>
                        {apt.followup && (
                          <Link
                            href={`/book?mode=followup`}
                            className="btn btn-primary text-xs px-3 min-h-[38px]"
                          >
                            <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                            Book Follow-up ({apt.followup.label})
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Security / Change Password & Reminders */}
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <KeyRound className="w-5 h-5 text-primary" />
                <h2 className="text-h3 text-primary-deep">Account &amp; Password</h2>
              </div>
              {user ? (
                <form onSubmit={handleChangePassword} className="space-y-3">
                  <p className="text-xs text-muted">
                    Username: <strong className="text-primary-deep">{user.phone || user.email}</strong>. Update your system-generated password below if desired:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="password"
                      minLength={8}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="input flex-1"
                      placeholder="New password (min 8 chars)"
                      required
                    />
                    <Button type="submit" isLoading={pwLoading}>
                      Update
                    </Button>
                  </div>
                  {pwMessage && (
                    <p className="text-xs font-medium text-primary">{pwMessage}</p>
                  )}
                </form>
              ) : (
                <p className="text-small text-muted">
                  Sign in or complete a consultation booking to manage your password and reminders.
                </p>
              )}

              {activeApt?.reminders && activeApt.reminders.length > 0 && (
                <div className="mt-5 pt-4 border-t border-botanical-border">
                  <p className="text-xs font-bold text-primary-deep flex items-center gap-1.5 mb-2">
                    <Bell className="w-4 h-4 text-primary" />
                    Automated Reminders for #{activeApt.appointment_ref}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeApt.reminders.map((r) => (
                      <span key={r.offset_label} className="pill pill-info">
                        <CheckCircle className="w-3 h-3 mr-1 text-primary" />
                        {r.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
