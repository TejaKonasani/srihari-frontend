'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Video,
  Headphones,
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  CreditCard,
  Banknote,
  Smartphone,
  UserCheck,
  ShieldCheck,
} from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/lib/utils'
import {
  API_URL,
  getToken,
  saveLocalAppointment,
  saveLocalPayment,
} from '@/lib/api'

type Step = 'mode' | 'calendar' | 'intake' | 'review' | 'payment' | 'confirmation'

const MODES = [
  { id: 'video', icon: Video, title: 'Video Consultation', description: 'Face-to-face via secure video room', duration: 30, price: 500, eligible: true },
  { id: 'audio', icon: Headphones, title: 'Audio Consultation', description: 'Voice consultation for quick follow-ups', duration: 20, price: 350, eligible: true },
  { id: 'followup', icon: Clock, title: 'Follow-up Visit', description: 'Monitor your treatment progress', duration: 15, price: 300, eligible: true },
  { id: 'in-person', icon: MapPin, title: 'In-Person Visit', description: 'At clinic location', duration: 30, price: 500, eligible: false },
]

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM',
  '04:30 PM', '05:00 PM', '05:30 PM',
]

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export default function BookPage() {
  const [step, setStep] = useState<Step>('mode')
  const [selectedMode, setSelectedMode] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [reason, setReason] = useState('')
  const [symptoms, setSymptoms] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'upi' | 'card'>('upi')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [bookingResult, setBookingResult] = useState<{
    appointmentRef: string
    paymentStatus: string
    paymentMethod: string
    meetingUrl: string
  } | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const modeParam = params.get('mode')
    if (modeParam && MODES.some((m) => m.id === modeParam && m.eligible)) {
      setSelectedMode(modeParam)
    }
  }, [])

  const today = new Date()
  const currentMode = MODES.find((m) => m.id === selectedMode)

  const handleConfirmPayment = async () => {
    if (!currentMode) return
    setIsSubmitting(true)
    const fallbackRef = `SH-${Math.floor(1000 + Math.random() * 9000)}`
    const jitsiAppId =
      process.env.NEXT_PUBLIC_JITSI_APP_ID || 'vpaas-magic-cookie-ca1cdc0845874b5cac19a5976a91e19b'
    const fallbackMeetingUrl = `https://8x8.vc/${jitsiAppId}/srihari-${fallbackRef.toLowerCase()}`
    const scheduledDateObj = new Date(
      today.getFullYear(),
      today.getMonth(),
      parseInt(selectedDate || String(today.getDate()), 10)
    )
    const scheduledAt = scheduledDateObj.toISOString()

    try {
      const token = getToken()
      if (token) {
        const aptRes = await fetch(`${API_URL}/api/appointments`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            service_id: currentMode.id,
            mode: currentMode.id,
            scheduled_at: scheduledAt,
            reason_for_visit: reason,
            symptoms,
          }),
        })
        if (aptRes.ok) {
          const aptData = await aptRes.json()
          const apt = aptData.appointment
          const payRes = await fetch(`${API_URL}/api/payments/verify`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              appointment_id: apt.id,
              payment_method: paymentMethod,
              amount_inr: currentMode.price,
            }),
          })
          const payData = await payRes.json().catch(() => ({}))
          const finalApt = payData.appointment || {
            ...apt,
            status: 'confirmed',
            payment_status: paymentMethod === 'cash' ? 'cash_pending' : 'paid',
            payment_method: paymentMethod,
          }
          saveLocalAppointment(finalApt)
          if (payData.payment) saveLocalPayment(payData.payment)
          setBookingResult({
            appointmentRef: finalApt.appointment_ref,
            paymentStatus: finalApt.payment_status,
            paymentMethod,
            meetingUrl: finalApt.meeting_url || fallbackMeetingUrl,
          })
          setStep('confirmation')
          return
        }
      }

      const localApt = {
        id: `local-${Date.now()}`,
        appointment_ref: fallbackRef,
        mode: currentMode.title,
        status: 'confirmed',
        payment_status: paymentMethod === 'cash' ? 'cash_pending' : 'paid',
        payment_method: paymentMethod,
        scheduled_at: scheduledAt,
        duration_minutes: currentMode.duration,
        price_inr: currentMode.price,
        reason_for_visit: reason,
        meeting_url: fallbackMeetingUrl,
        created_at: new Date().toISOString(),
      }
      saveLocalAppointment(localApt)
      saveLocalPayment({
        id: `pay-${Date.now()}`,
        payment_ref: `PAY-${Math.floor(1000 + Math.random() * 9000)}`,
        appointment_id: localApt.id,
        amount_inr: currentMode.price,
        payment_method: paymentMethod,
        status: paymentMethod === 'cash' ? 'cash_pending' : 'completed',
        created_at: new Date().toISOString(),
      })
      setBookingResult({
        appointmentRef: fallbackRef,
        paymentStatus: localApt.payment_status,
        paymentMethod,
        meetingUrl: fallbackMeetingUrl,
      })
      setStep('confirmation')
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStepIndicator = () => {
    const stepOrder: Step[] = ['mode', 'calendar', 'intake', 'review', 'payment', 'confirmation']
    const currentIndex = stepOrder.indexOf(step)
    const labels = ['Mode', 'Date & Time', 'Details', 'Review', 'Confirm']

    return (
      <div className="flex items-center justify-center gap-1 sm:gap-3 flex-nowrap">
        {labels.map((label, i) => {
          const isActive = i === currentIndex || (currentIndex === 5 && i === 4)
          const isCompleted = i < currentIndex
          return (
            <div key={label} className="flex items-center">
              <div
                className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-primary text-white shadow-btn'
                    : isCompleted
                    ? 'bg-sage text-primary-deep border border-fresh-sage'
                    : 'bg-white/90 text-muted border border-botanical-border'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-xs ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : isCompleted
                      ? 'bg-primary text-white'
                      : 'bg-cream text-muted'
                  }`}
                >
                  {isCompleted ? <CheckCircle className="w-3.5 h-3.5" /> : i + 1}
                </span>
                <span className="hidden sm:inline">{label}</span>
              </div>
              {i < labels.length - 1 && (
                <div
                  className={`w-3 sm:w-6 h-0.5 mx-1 ${
                    isCompleted ? 'bg-primary' : 'bg-botanical-border'
                  }`}
                />
              )}
            </div>
          )
        })}
      </div>
    )
  }

  const renderModeStep = () => (
    <div>
      <h2 className="text-h2 text-primary-deep text-[28px] mb-2">Select Consultation Mode</h2>
      <p className="text-body text-muted mb-6">
        Choose how you would like to consult with Dr. S. Hari Rao.
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        {MODES.map((mode) => {
          const isSelected = selectedMode === mode.id
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => mode.eligible && setSelectedMode(mode.id)}
              disabled={!mode.eligible}
              className={`card text-left transition-all ${
                isSelected
                  ? 'border-2 border-primary bg-sage/30 shadow-card-hover'
                  : mode.eligible
                  ? 'hover:-translate-y-1 hover:shadow-card-hover cursor-pointer'
                  : 'opacity-55 cursor-not-allowed'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-sage rounded-2xl flex items-center justify-center text-primary">
                  <mode.icon className="w-6 h-6" />
                </div>
                {isSelected && <span className="pill pill-success">Selected</span>}
                {!mode.eligible && <span className="pill pill-info">Unavailable</span>}
              </div>
              <h3 className="text-h3 text-primary-deep mb-1">{mode.title}</h3>
              <p className="text-small text-muted mb-4">{mode.description}</p>
              <div className="flex items-center justify-between pt-3 border-t border-botanical-border">
                <span className="flex items-center gap-1.5 text-sm text-muted">
                  <Clock className="w-4 h-4 text-primary" />
                  {mode.duration} min
                </span>
                <span className="text-xl font-heading font-bold text-primary-deep">
                  {formatCurrency(mode.price)}
                </span>
              </div>
            </button>
          )
        })}
      </div>
      <div className="mt-6 flex justify-end">
        <Button onClick={() => setStep('calendar')} disabled={!selectedMode}>
          Continue to Date &amp; Time
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )

  const renderCalendarStep = () => {
    const year = today.getFullYear()
    const month = today.getMonth()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const firstDay = new Date(year, month, 1).getDay()
    const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1)

    return (
      <div>
        <button
          type="button"
          onClick={() => setStep('mode')}
          className="text-sm font-semibold text-primary hover:underline mb-4 inline-flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Mode
        </button>
        <h2 className="text-h2 text-primary-deep text-[28px] mb-1">Select Date &amp; Time</h2>
        <p className="text-body text-muted mb-6">
          Choose a convenient date and an available time slot (IST).
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Calendar */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-h3 text-primary-deep">
                {MONTHS[month]} {year}
              </h3>
              <span className="text-xs font-semibold text-muted uppercase tracking-wider">IST</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
              {DAYS.map((d) => (
                <div key={d} className="text-xs font-semibold text-muted py-1">
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {dates.map((date) => {
                const isPast = date < today.getDate()
                const isSelected = selectedDate === String(date)
                return (
                  <button
                    key={date}
                    type="button"
                    disabled={isPast}
                    onClick={() => setSelectedDate(String(date))}
                    className={`min-h-[40px] rounded-xl text-sm font-medium transition-all ${
                      isPast
                        ? 'text-muted/35 cursor-not-allowed'
                        : isSelected
                        ? 'bg-primary text-white shadow-sm'
                        : 'hover:bg-sage text-primary-deep'
                    }`}
                  >
                    {date}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Time Slots */}
          <div className="card">
            <h3 className="text-h3 text-primary-deep mb-1">Available Time Slots</h3>
            <p className="text-xs text-muted mb-4">
              {selectedDate
                ? `${MONTHS[month]} ${selectedDate}, ${year}`
                : 'Select a date first'}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {TIME_SLOTS.map((slot) => {
                const isSelected = selectedTime === slot
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={!selectedDate}
                    onClick={() => setSelectedTime(slot)}
                    className={`min-h-[44px] px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all ${
                      !selectedDate
                        ? 'opacity-45 cursor-not-allowed bg-cream border-botanical-border'
                        : isSelected
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'bg-white border-botanical-border text-primary-deep hover:border-primary hover:bg-sage/40'
                    }`}
                  >
                    {slot}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <Button variant="secondary" onClick={() => setStep('mode')}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <Button onClick={() => setStep('intake')} disabled={!selectedDate || !selectedTime}>
            Continue to Details
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    )
  }

  const renderIntakeStep = () => (
    <div>
      <button
        type="button"
        onClick={() => setStep('calendar')}
        className="text-sm font-semibold text-primary hover:underline mb-4 inline-flex items-center gap-1"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h2 className="text-h2 text-primary-deep text-[28px] mb-2">Visit Details</h2>
      <p className="text-body text-muted mb-6">
        Share your primary health concern to help the doctor prepare for your consultation.
      </p>

      <div className="card space-y-5">
        <div>
          <label className="label" htmlFor="reason">Reason for Visit *</label>
          <input
            id="reason"
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="input"
            placeholder="e.g., Recurring migraine, seasonal allergy, skin concern"
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="symptoms">Symptoms &amp; History (Optional)</label>
          <textarea
            id="symptoms"
            rows={4}
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            className="input min-h-[120px]"
            placeholder="Describe duration, triggers, or current medications..."
          />
        </div>
        <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-sage/45 text-xs text-primary-deep">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span>Your health details are kept strictly confidential and shared only with Dr. S. Hari Rao.</span>
        </div>
      </div>

      <div className="mt-6 flex justify-between">
        <Button variant="secondary" onClick={() => setStep('calendar')}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        <Button onClick={() => setStep('review')} disabled={!reason.trim()}>
          Review Booking
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )

  const renderReviewStep = () => (
    <div>
      <button
        type="button"
        onClick={() => setStep('intake')}
        className="text-sm font-semibold text-primary hover:underline mb-4 inline-flex items-center gap-1"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h2 className="text-h2 text-primary-deep text-[28px] mb-2">Review Your Booking</h2>
      <p className="text-body text-muted mb-6">
        Please review your consultation details before confirming.
      </p>

      <div className="card mb-4 space-y-3">
        <div className="flex justify-between py-2 border-b border-botanical-border">
          <span className="text-sm text-muted">Consultation Mode</span>
          <span className="text-sm font-semibold text-primary-deep">{currentMode?.title}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-botanical-border">
          <span className="text-sm text-muted">Date</span>
          <span className="text-sm font-semibold text-primary-deep">
            {selectedDate ? `${MONTHS[today.getMonth()]} ${selectedDate}, ${today.getFullYear()}` : '-'}
          </span>
        </div>
        <div className="flex justify-between py-2 border-b border-botanical-border">
          <span className="text-sm text-muted">Time</span>
          <span className="text-sm font-semibold text-primary-deep">{selectedTime}</span>
        </div>
        <div className="flex justify-between py-2 border-b border-botanical-border">
          <span className="text-sm text-muted">Duration</span>
          <span className="text-sm font-semibold text-primary-deep">{currentMode?.duration} min</span>
        </div>
        <div className="flex justify-between py-2">
          <span className="text-sm text-muted">Reason</span>
          <span className="text-sm font-semibold text-primary-deep text-right max-w-[240px] truncate">
            {reason}
          </span>
        </div>
      </div>

      <div className="card bg-sage/40 mb-6 flex items-center justify-between">
        <div>
          <p className="font-semibold text-primary-deep">Total Consultation Fee</p>
          <p className="text-xs text-muted">Free rescheduling up to 12 hours before slot</p>
        </div>
        <span className="text-2xl font-heading font-bold text-primary-deep">
          {formatCurrency(currentMode?.price || 0)}
        </span>
      </div>

      <div className="flex justify-between">
        <Button variant="secondary" onClick={() => setStep('intake')}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        <Button onClick={() => setStep('payment')}>
          Proceed to Confirm
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )

  const renderPaymentStep = () => (
    <div>
      <button
        type="button"
        onClick={() => setStep('review')}
        className="text-sm font-semibold text-primary hover:underline mb-4 inline-flex items-center gap-1"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h2 className="text-h2 text-primary-deep text-[28px] mb-2">Confirm &amp; Payment</h2>
      <p className="text-body text-muted mb-6">
        Select Cash or instant Test Bypass for UPI / Card to complete your booking.
      </p>

      <div className="space-y-3 mb-6">
        {[
          {
            id: 'cash' as const,
            label: 'Cash (Pay at Clinic / Delivery)',
            desc: 'Confirm booking now and pay in cash',
            icon: Banknote,
          },
          {
            id: 'upi' as const,
            label: 'UPI (Test Bypass)',
            desc: 'Instant test confirmation without gateway redirect',
            icon: Smartphone,
          },
          {
            id: 'card' as const,
            label: 'Credit / Debit Card (Test Bypass)',
            desc: 'Instant test confirmation without card entry',
            icon: CreditCard,
          },
        ].map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => setPaymentMethod(method.id)}
            className={`w-full card text-left transition-all flex items-center justify-between ${
              paymentMethod === method.id
                ? 'border-2 border-primary bg-sage/30'
                : 'hover:shadow-card-hover'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 bg-sage rounded-2xl flex items-center justify-center text-primary shrink-0">
                <method.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-primary-deep">{method.label}</p>
                <p className="text-xs text-muted">{method.desc}</p>
              </div>
            </div>
            <span
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                paymentMethod === method.id ? 'border-primary bg-primary' : 'border-botanical-border'
              }`}
            >
              {paymentMethod === method.id && <span className="w-2 h-2 rounded-full bg-white" />}
            </span>
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <Button variant="secondary" onClick={() => setStep('review')}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        <Button onClick={handleConfirmPayment} isLoading={isSubmitting}>
          {paymentMethod === 'cash'
            ? `Confirm Cash Booking (${formatCurrency(currentMode?.price || 0)})`
            : `Bypass & Pay ${formatCurrency(currentMode?.price || 0)} (${paymentMethod.toUpperCase()})`}
        </Button>
      </div>
    </div>
  )

  const renderConfirmation = () => (
    <div className="text-center py-6">
      <div className="w-16 h-16 bg-sage rounded-full flex items-center justify-center mx-auto mb-5 text-primary">
        <CheckCircle className="w-9 h-9" />
      </div>
      <h2 className="text-h2 text-primary-deep text-[30px] mb-2">Appointment Confirmed!</h2>
      <p className="text-body text-muted mb-6">
        Your {currentMode?.title.toLowerCase()} has been booked successfully.
      </p>

      <div className="card max-w-md mx-auto mb-6 text-left space-y-3">
        <div className="flex justify-between">
          <span className="text-sm text-muted">Appointment ID</span>
          <span className="text-sm font-mono font-bold text-primary-deep">
            #{bookingResult?.appointmentRef || 'SH-1001'}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted">Mode</span>
          <span className="text-sm font-semibold text-primary-deep">{currentMode?.title}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted">Date &amp; Time</span>
          <span className="text-sm font-semibold text-primary-deep">
            {selectedDate ? `${MONTHS[today.getMonth()]} ${selectedDate}` : '-'} at {selectedTime}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted">Payment Method</span>
          <span className="text-sm font-semibold text-primary-deep uppercase">
            {bookingResult?.paymentMethod || paymentMethod}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted">Payment Status</span>
          <span
            className={`pill ${
              bookingResult?.paymentStatus === 'cash_pending' ? 'pill-warning' : 'pill-success'
            }`}
          >
            {bookingResult?.paymentStatus === 'cash_pending' ? 'Cash Pending' : 'Paid'}
          </span>
        </div>
        {bookingResult?.meetingUrl && (
          <div className="pt-3 border-t border-botanical-border">
            <a
              href={bookingResult.meetingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary w-full text-sm"
            >
              <Video className="w-4 h-4 mr-2" />
              Open Jitsi Video Room
            </a>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/dashboard" className="btn btn-primary">
          Go to Dashboard
        </Link>
        <Link href="/appointments" className="btn btn-secondary">
          View My Appointments
        </Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-[76px] lg:pt-[84px]">
        {/* Botanical Booking Header */}
        <BotanicalBackground intensity="section" className="border-b border-botanical-border/70">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 text-center space-y-5">
            <div>
              <h1 className="text-h1 text-primary-deep mb-2">Book Your Consultation</h1>
              <p className="text-body text-muted">
                Get personalized homeopathic care from the comfort of your home.
              </p>
            </div>
            {renderStepIndicator()}
          </div>
        </BotanicalBackground>

        {/* Main Booking Workspace */}
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar Summary */}
            <aside className="lg:col-span-4 space-y-4">
              <div className="card">
                <p className="text-xs font-bold uppercase tracking-[1.5px] text-olive-sage mb-3">
                  Selected Practitioner
                </p>
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-sage flex items-center justify-center text-primary shrink-0">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-heading text-lg text-primary-deep">Dr. S. Hari Rao</p>
                    <p className="text-xs text-muted">BHMS (Demo) &bull; Homeopathy Practitioner</p>
                  </div>
                </div>
              </div>

              <div className="card space-y-3">
                <p className="text-xs font-bold uppercase tracking-[1.5px] text-olive-sage">
                  Consultation Summary
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Mode</span>
                  <span className="font-semibold text-primary-deep">
                    {currentMode?.title || 'Not selected'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted">Duration</span>
                  <span className="font-semibold text-primary-deep">
                    {currentMode ? `${currentMode.duration} min` : '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm pt-2 border-t border-botanical-border">
                  <span className="text-muted">Fee</span>
                  <span className="text-lg font-heading font-bold text-primary-deep">
                    {currentMode ? formatCurrency(currentMode.price) : '—'}
                  </span>
                </div>
              </div>
            </aside>

            {/* Right Step Content */}
            <div className="lg:col-span-8">
              {step === 'mode' && renderModeStep()}
              {step === 'calendar' && renderCalendarStep()}
              {step === 'intake' && renderIntakeStep()}
              {step === 'review' && renderReviewStep()}
              {step === 'payment' && renderPaymentStep()}
              {step === 'confirmation' && renderConfirmation()}
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
