'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  CheckCircle,
  Banknote,
  FileText,
  RefreshCw,
  Video,
  Headphones,
  MapPin,
  LogOut,
  Bell,
  Lock,
} from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/lib/utils'
import {
  API_URL,
  clearSession,
  getToken,
  getUser,
  type StoredAppointment,
  type StoredUser,
} from '@/lib/api'

export default function DoctorWorkspacePage() {
  const router = useRouter()
  const [user, setUser] = useState<StoredUser | null>(null)
  const [authChecked, setAuthChecked] = useState(false)
  const [appointments, setAppointments] = useState<StoredAppointment[]>([])
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'cash_pending' | 'completed'>('all')
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [statusMessage, setStatusMessage] = useState('')
  const [remediesDraft, setRemediesDraft] = useState<Record<string, string>>({})
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({})
  const [followupChoice, setFollowupChoice] = useState<Record<string, '1_week' | '1_month' | 'none'>>({})

  const loadAppointments = async (token: string) => {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/appointments/all`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.appointments) {
        setAppointments(data.appointments)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const u = getUser()
    const token = getToken()
    setUser(u)
    setAuthChecked(true)
    if (u && token && ['doctor', 'admin', 'assistant', 'owner'].includes(u.role)) {
      void loadAppointments(token)
    } else {
      setLoading(false)
    }
  }, [])

  const isAuthorized = Boolean(
    user && ['doctor', 'admin', 'assistant', 'owner'].includes(user.role)
  )

  const handleMarkPaid = async (id: string) => {
    const token = getToken()
    if (!token) return
    setBusyId(id)
    setStatusMessage('')
    try {
      const res = await fetch(`${API_URL}/api/appointments/${id}/mark-paid`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setStatusMessage(
          `Cash marked as Paid for #${data.appointment?.appointment_ref}. Invoice & portal login credentials emailed to patient.`
        )
        await loadAppointments(token)
      }
    } finally {
      setBusyId(null)
    }
  }

  const handleCompleteVisit = async (id: string) => {
    const token = getToken()
    if (!token) return
    setBusyId(id)
    setStatusMessage('')
    const interval = followupChoice[id] || '1_week'
    const rawRemedies = remediesDraft[id] || 'Arsenicum Album 30C — 4 pills twice daily for 7 days\nNux Vomica 200C — 1 dose at bedtime'
    const remediesList = rawRemedies.split('\n').map((r) => r.trim()).filter(Boolean)
    const clinicalNotes = notesDraft[id] || 'Take remedies 20 minutes away from food, coffee, or mint.'

    try {
      const res = await fetch(`${API_URL}/api/appointments/${id}/complete-visit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          followup_interval: interval,
          remedies: remediesList,
          notes: clinicalNotes,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setStatusMessage(
          `Consultation #${data.appointment?.appointment_ref} completed. Prescription PDF & follow-up email sent to patient.`
        )
        await loadAppointments(token)
      }
    } finally {
      setBusyId(null)
    }
  }

  const handleLogout = () => {
    clearSession()
    router.push('/login')
  }

  const filteredAppointments = appointments.filter((apt) => {
    if (filter === 'upcoming') return apt.status === 'confirmed'
    if (filter === 'cash_pending') return apt.payment_status === 'cash_pending'
    if (filter === 'completed') return apt.status === 'completed'
    return true
  })

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-[76px] lg:pt-[84px] py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {!authChecked ? (
            <div className="card text-center py-12 text-muted">Checking authorization...</div>
          ) : !isAuthorized ? (
            <div className="card max-w-lg mx-auto text-center py-10 space-y-4">
              <div className="w-14 h-14 bg-sage rounded-full flex items-center justify-center mx-auto text-primary">
                <Lock className="w-7 h-7" />
              </div>
              <h1 className="text-h2 text-primary-deep">Doctor Sign-In Required</h1>
              <p className="text-body text-muted">
                Clinical queues, patient intake notes, and prescription controls are restricted to Dr. Srihari and authorized clinic staff.
              </p>
              <Link href="/login" className="btn btn-primary">
                Sign In as Doctor
              </Link>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[2px] text-olive-sage mb-1">
                    Clinical Workspace
                  </p>
                  <h1 className="text-h1 text-primary-deep">Dr. Srihari&rsquo;s Consultation Queue</h1>
                  <p className="text-small text-muted">
                    Signed in as {user?.email} ({user?.role})
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => getToken() && loadAppointments(getToken()!)}
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh Queue
                  </Button>
                  <Button variant="secondary" onClick={handleLogout}>
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { id: 'all' as const, label: `All (${appointments.length})` },
                  { id: 'upcoming' as const, label: 'Upcoming' },
                  { id: 'cash_pending' as const, label: 'Cash Pending' },
                  { id: 'completed' as const, label: 'Completed' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                      filter === tab.id
                        ? 'bg-primary text-white shadow-sm'
                        : 'bg-white border border-botanical-border text-primary-deep hover:bg-sage/40'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {statusMessage && (
                <div className="mb-6 p-4 rounded-2xl bg-sage border border-fresh-sage text-sm text-primary-deep font-medium">
                  {statusMessage}
                </div>
              )}

              {loading ? (
                <div className="card text-center py-10 text-muted">Loading patient queue...</div>
              ) : filteredAppointments.length === 0 ? (
                <div className="card text-center py-12 text-muted">
                  No appointments in this view yet.
                </div>
              ) : (
                <div className="space-y-5">
                  {filteredAppointments.map((apt) => (
                    <div key={apt.id} className="card space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-h3 text-primary-deep">
                              #{apt.appointment_ref} &bull; {apt.patient_name || 'Patient'}
                            </h2>
                            <span className="pill pill-info uppercase">{apt.mode}</span>
                            <span className={`pill ${apt.payment_status === 'cash_pending' ? 'pill-warning' : 'pill-success'}`}>
                              {apt.payment_status === 'cash_pending' ? 'Cash Pending' : 'Paid'}
                            </span>
                            <span className="pill pill-info capitalize">{apt.status}</span>
                          </div>
                          <p className="text-small text-muted">
                            {apt.patient_gender ? `${apt.patient_gender}, ${apt.patient_age} yrs • ` : ''}
                            Phone: {apt.patient_phone} &bull; WhatsApp: {apt.patient_whatsapp || apt.patient_phone} &bull; {apt.patient_email}
                          </p>
                          <p className="text-sm font-medium text-primary-deep">
                            {new Date(apt.scheduled_at).toLocaleString('en-IN', {
                              dateStyle: 'full',
                              timeStyle: 'short',
                              timeZone: 'Asia/Kolkata',
                            })}{' '}
                            IST &bull; {formatCurrency(apt.price_inr)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {apt.mode !== 'in-person' && apt.portal_room_path && apt.status === 'confirmed' && (
                            <Link href={apt.portal_room_path} className="btn btn-primary text-xs px-4">
                              {apt.mode === 'audio' ? (
                                <Headphones className="w-4 h-4 mr-1.5" />
                              ) : (
                                <Video className="w-4 h-4 mr-1.5" />
                              )}
                              Start {apt.mode} Room
                            </Link>
                          )}
                          {apt.mode === 'in-person' && (
                            <span className="pill pill-info inline-flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              In-Clinic
                            </span>
                          )}
                          {apt.payment_status === 'cash_pending' && (
                            <Button
                              onClick={() => handleMarkPaid(apt.id)}
                              isLoading={busyId === apt.id}
                              className="text-xs px-4"
                            >
                              <Banknote className="w-4 h-4 mr-1.5" />
                              Mark Cash Paid
                            </Button>
                          )}
                        </div>
                      </div>

                      {/* Intake Summary */}
                      <div className="p-3.5 rounded-2xl bg-cream/70 border border-botanical-border text-xs text-primary-deep space-y-1">
                        <p><strong>Reason for Visit:</strong> {apt.reason_for_visit || '—'}</p>
                        {apt.symptoms && <p><strong>Symptoms &amp; History:</strong> {apt.symptoms}</p>}
                        {apt.reminders && apt.reminders.length > 0 && (
                          <p className="flex items-center gap-1.5 pt-1 text-muted">
                            <Bell className="w-3.5 h-3.5 text-primary" />
                            <span>
                              Reminders queued: {apt.reminders.map((r) => r.label).join(', ')}
                            </span>
                          </p>
                        )}
                      </div>

                      {/* Doctor Prescription & Follow-up Composer */}
                      {apt.status !== 'completed' && apt.status !== 'cancelled' ? (
                        <div className="pt-3 border-t border-botanical-border space-y-3">
                          <p className="text-xs font-bold uppercase tracking-[1.5px] text-olive-sage">
                            Encounter Notes &amp; Prescription Composer
                          </p>
                          <div className="grid md:grid-cols-2 gap-3">
                            <div>
                              <label className="label text-xs">Remedies (one per line)</label>
                              <textarea
                                rows={2}
                                value={
                                  remediesDraft[apt.id] ??
                                  'Arsenicum Album 30C — 4 pills twice daily for 7 days\nNux Vomica 200C — 1 dose at bedtime'
                                }
                                onChange={(e) =>
                                  setRemediesDraft({ ...remediesDraft, [apt.id]: e.target.value })
                                }
                                className="input text-xs min-h-[72px]"
                              />
                            </div>
                            <div>
                              <label className="label text-xs">Clinical Instructions</label>
                              <textarea
                                rows={2}
                                value={
                                  notesDraft[apt.id] ??
                                  'Take remedies 20 minutes away from food, coffee, or mint.'
                                }
                                onChange={(e) =>
                                  setNotesDraft({ ...notesDraft, [apt.id]: e.target.value })
                                }
                                className="input text-xs min-h-[72px]"
                              />
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-primary-deep">Follow-up:</span>
                              <select
                                value={followupChoice[apt.id] || '1_week'}
                                onChange={(e) =>
                                  setFollowupChoice({
                                    ...followupChoice,
                                    [apt.id]: e.target.value as '1_week' | '1_month' | 'none',
                                  })
                                }
                                className="input py-1.5 text-xs w-auto min-h-[40px]"
                              >
                                <option value="1_week">After 1 Week</option>
                                <option value="1_month">After 1 Month</option>
                                <option value="none">No Follow-up</option>
                              </select>
                            </div>
                            <Button
                              variant="secondary"
                              onClick={() => handleCompleteVisit(apt.id)}
                              isLoading={busyId === apt.id}
                              className="text-xs px-4"
                            >
                              <FileText className="w-4 h-4 mr-1.5" />
                              Complete &amp; Issue Prescription PDF
                            </Button>
                          </div>
                        </div>
                      ) : apt.prescription ? (
                        <div className="flex items-center justify-between p-3 rounded-2xl bg-sage/40 text-xs text-primary-deep">
                          <span className="inline-flex items-center gap-1.5 font-semibold">
                            <CheckCircle className="w-4 h-4 text-primary" />
                            Prescription {apt.prescription.id} issued
                            {apt.followup ? ` • Follow-up: ${apt.followup.label}` : ''}
                          </span>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
