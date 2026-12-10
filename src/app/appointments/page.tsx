'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Calendar,
  Video,
  Clock,
  ArrowLeft,
  Plus,
  MapPin,
  Download,
  RefreshCw,
  XCircle,
} from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Button } from '@/components/ui/Button'
import {
  API_URL,
  getLocalAppointments,
  getToken,
  saveLocalAppointment,
  type StoredAppointment,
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

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<StoredAppointment[]>([])
  const [actionMsg, setActionMsg] = useState('')
  const [busyId, setBusyId] = useState<string | null>(null)

  const loadAppointments = () => {
    const local = getLocalAppointments()
    if (local.length > 0) setAppointments(local)
    const token = getToken()
    if (token) {
      fetch(`${API_URL}/api/appointments`, {
        headers: { Authorization: `Bearer ${token}` },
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

  useEffect(() => {
    loadAppointments()
  }, [])

  const handleCancel = async (apt: StoredAppointment) => {
    setBusyId(apt.id)
    setActionMsg('')
    try {
      const token = getToken()
      const res = await fetch(`${API_URL}/api/appointments/${apt.id}/cancel`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ reason: 'Patient requested cancellation' }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setActionMsg(data.error || 'Unable to cancel appointment.')
        return
      }
      if (data.appointment) {
        saveLocalAppointment(data.appointment)
        loadAppointments()
        setActionMsg(`Appointment #${apt.appointment_ref} has been cancelled.`)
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
              <h1 className="text-h1 text-primary-deep">My Appointments</h1>
              <p className="text-small text-muted">
                Rescheduling is open up to 4 days before your visit; cancellation is open up to 1 day before.
              </p>
            </div>
            <Link href="/book" className="btn btn-primary">
              <Plus className="w-4 h-4 mr-1.5" />
              Book New Consultation
            </Link>
          </div>

          {actionMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-sage border border-fresh-sage text-sm text-primary-deep">
              {actionMsg}
            </div>
          )}

          {appointments.length === 0 ? (
            <div className="card text-center py-12 space-y-4">
              <p className="text-body text-muted">You have no appointments yet.</p>
              <Link href="/book" className="btn btn-primary">
                Book Your First Consultation
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map((apt) => {
                const hoursUntil = (new Date(apt.scheduled_at).getTime() - Date.now()) / (1000 * 60 * 60)
                const canReschedule = apt.status === 'confirmed' && hoursUntil >= 96
                const canCancel = apt.status === 'confirmed' && hoursUntil >= 24

                return (
                  <div key={apt.id} className="card space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-sage rounded-2xl flex items-center justify-center shrink-0 text-primary">
                          {apt.mode === 'in-person' ? <MapPin className="w-6 h-6" /> : <Video className="w-6 h-6" />}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h2 className="text-h3 text-primary-deep capitalize">
                              {apt.mode} Consultation
                            </h2>
                            <span className={`pill ${apt.status === 'cancelled' ? 'pill-error' : 'pill-success'} capitalize`}>
                              {apt.status}
                            </span>
                            <span className={`pill ${apt.payment_status === 'cash_pending' ? 'pill-warning' : 'pill-info'}`}>
                              {apt.payment_status === 'cash_pending' ? 'Cash Pending' : 'Paid'}
                            </span>
                          </div>
                          <p className="text-small text-muted">
                            Dr. S. Hari Rao &bull; #{apt.appointment_ref}
                            {apt.invoice_number ? ` • ${apt.invoice_number}` : ''}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-primary-deep">
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-4 h-4 text-primary" />
                              {new Date(apt.scheduled_at).toLocaleString('en-IN', {
                                dateStyle: 'medium',
                                timeStyle: 'short',
                                timeZone: 'Asia/Kolkata',
                              })}{' '}
                              IST
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-4 h-4 text-primary" />
                              {apt.duration_minutes} min
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {apt.mode !== 'in-person' && apt.portal_room_path && apt.status === 'confirmed' && (
                          <Link href={apt.portal_room_path} className="btn btn-primary text-xs px-4">
                            <Video className="w-4 h-4 mr-1.5" />
                            Consultation Room
                          </Link>
                        )}
                        {canReschedule && (
                          <Link
                            href={`/book?reschedule=${apt.id}&mode=${apt.mode}`}
                            className="btn btn-secondary text-xs px-4"
                          >
                            Change Date
                          </Link>
                        )}
                        {canCancel && (
                          <Button
                            variant="secondary"
                            onClick={() => handleCancel(apt)}
                            isLoading={busyId === apt.id}
                            className="text-xs px-4 border-red-300 text-red-700 hover:bg-red-600 hover:text-white"
                          >
                            <XCircle className="w-4 h-4 mr-1.5" />
                            Cancel
                          </Button>
                        )}
                      </div>
                    </div>

                    {apt.status === 'confirmed' && (!canReschedule || !canCancel) && (
                      <p className="text-xs text-muted border-t border-botanical-border pt-3">
                        {!canReschedule && 'Change Date closed (less than 4 days before visit). '}
                        {!canCancel && 'Cancellation closed (less than 24 hours before visit).'}
                      </p>
                    )}

                    {apt.prescription && (
                      <div className="p-4 rounded-2xl bg-sage/35 border border-botanical-border flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold text-primary-deep">
                            Prescription {apt.prescription.id} Ready
                          </p>
                          {apt.followup && (
                            <p className="text-xs text-muted">{apt.followup.message}</p>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Button
                            variant="secondary"
                            onClick={() => openPrintablePrescription(apt)}
                            className="text-xs px-3 min-h-[38px]"
                          >
                            <Download className="w-3.5 h-3.5 mr-1.5" />
                            Download PDF
                          </Button>
                          {apt.followup && (
                            <Link
                              href="/book?mode=followup"
                              className="btn btn-primary text-xs px-3 min-h-[38px]"
                            >
                              <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
                              Book Follow-up
                            </Link>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
