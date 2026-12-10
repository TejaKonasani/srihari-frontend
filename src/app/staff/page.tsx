'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { CheckCircle, Banknote, FileText, RefreshCw, ArrowLeft } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/lib/utils'
import { API_URL, type StoredAppointment } from '@/lib/api'

export default function StaffConsolePage() {
  const [appointments, setAppointments] = useState<StoredAppointment[]>([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [statusMessage, setStatusMessage] = useState('')
  const [followupChoice, setFollowupChoice] = useState<Record<string, '1_week' | '1_month' | 'none'>>({})

  const loadAppointments = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/appointments/all`)
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.appointments) {
        setAppointments(data.appointments)
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadAppointments()
  }, [])

  const handleMarkPaid = async (id: string) => {
    setBusyId(id)
    setStatusMessage('')
    try {
      const res = await fetch(`${API_URL}/api/appointments/${id}/mark-paid`, {
        method: 'POST',
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setStatusMessage(
          `Cash marked as Paid for #${data.appointment?.appointment_ref}. Invoice & portal login credentials emailed to patient.`
        )
        await loadAppointments()
      }
    } finally {
      setBusyId(null)
    }
  }

  const handleCompleteVisit = async (id: string) => {
    setBusyId(id)
    setStatusMessage('')
    const interval = followupChoice[id] || '1_week'
    try {
      const res = await fetch(`${API_URL}/api/appointments/${id}/complete-visit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          followup_interval: interval,
          remedies: [
            'Arsenicum Album 30C — 4 pills twice daily for 7 days',
            'Nux Vomica 200C — 1 dose at bedtime',
          ],
          notes: 'Avoid coffee/mint 20 minutes around doses. Follow up as scheduled.',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setStatusMessage(
          `Consultation #${data.appointment?.appointment_ref} completed. Prescription PDF & follow-up notification emailed to patient.`
        )
        await loadAppointments()
      }
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-[76px] lg:pt-[84px] py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <Link href="/dashboard" className="text-sm text-primary font-semibold hover:underline inline-flex items-center gap-1 mb-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Link>
              <h1 className="text-h1 text-primary-deep">Doctor &amp; Receptionist Console</h1>
              <p className="text-body text-muted">
                Mark In-Person Cash payments as Paid, or complete visits to issue Prescriptions &amp; Follow-up reminders.
              </p>
            </div>
            <Button variant="secondary" onClick={loadAppointments}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>

          {statusMessage && (
            <div className="mb-6 p-4 rounded-2xl bg-sage border border-fresh-sage text-sm text-primary-deep font-medium">
              {statusMessage}
            </div>
          )}

          {loading ? (
            <div className="card text-center py-10 text-muted">Loading appointments...</div>
          ) : appointments.length === 0 ? (
            <div className="card text-center py-10 space-y-3">
              <p className="text-body text-muted">No appointments recorded in the current backend session yet.</p>
              <Link href="/book" className="btn btn-primary">
                Book a Test Consultation
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map((apt) => (
                <div key={apt.id} className="card space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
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
                        {apt.patient_email} &bull; {apt.patient_phone} &bull;{' '}
                        {new Date(apt.scheduled_at).toLocaleString('en-IN', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                          timeZone: 'Asia/Kolkata',
                        })}{' '}
                        IST &bull; {formatCurrency(apt.price_inr)}
                      </p>
                      {apt.reason_for_visit && (
                        <p className="text-xs text-primary-deep mt-1">
                          <strong>Reason:</strong> {apt.reason_for_visit}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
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

                      {apt.status !== 'completed' && apt.status !== 'cancelled' && (
                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={followupChoice[apt.id] || '1_week'}
                            onChange={(e) =>
                              setFollowupChoice({
                                ...followupChoice,
                                [apt.id]: e.target.value as '1_week' | '1_month' | 'none',
                              })
                            }
                            className="input py-2 text-xs w-auto min-h-[40px]"
                            aria-label="Follow-up recommendation"
                          >
                            <option value="1_week">Follow-up: 1 Week</option>
                            <option value="1_month">Follow-up: 1 Month</option>
                            <option value="none">No Follow-up</option>
                          </select>
                          <Button
                            variant="secondary"
                            onClick={() => handleCompleteVisit(apt.id)}
                            isLoading={busyId === apt.id}
                            className="text-xs px-4"
                          >
                            <FileText className="w-4 h-4 mr-1.5" />
                            Complete &amp; Issue Rx
                          </Button>
                        </div>
                      )}

                      {apt.status === 'completed' && (
                        <span className="pill pill-success inline-flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Rx Issued ({apt.prescription?.id})
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
