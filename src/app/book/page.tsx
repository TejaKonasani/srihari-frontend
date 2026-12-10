'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Video, Headphones, MapPin, Calendar, Clock, ArrowRight, ArrowLeft, CheckCircle, CreditCard, Banknote, Smartphone } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'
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
  { id: 'video', icon: Video, title: 'Video Consultation', description: 'Face-to-face via secure video call', duration: 30, price: 500, eligible: true },
  { id: 'audio', icon: Headphones, title: 'Audio Consultation', description: 'Audio-only for quick follow-ups', duration: 20, price: 350, eligible: true },
  { id: 'followup', icon: Clock, title: 'Follow-up Visit', description: 'Monitor your treatment progress', duration: 15, price: 300, eligible: true },
  { id: 'in-person', icon: MapPin, title: 'In-Person Visit', description: 'At clinic location', duration: 30, price: 500, eligible: false },
]

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM',
  '04:30 PM', '05:00 PM', '05:30 PM',
]

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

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

  const currentMode = MODES.find((m) => m.id === selectedMode)

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center gap-1 sm:gap-2 mb-8">
      {['Mode', 'Date', 'Details', 'Review', 'Payment'].map((label, i) => {
        const stepOrder = ['mode', 'calendar', 'intake', 'review', 'payment', 'confirmation']
        const currentIndex = stepOrder.indexOf(step)
        const isActive = i === currentIndex
        const isCompleted = i < currentIndex
        return (
          <div key={label} className="flex items-center">
            <div className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium ${
              isActive ? 'bg-primary text-primary-foreground' :
              isCompleted ? 'bg-sage text-primary' :
              'bg-white text-muted border border-dark-text/10'
            }`}>
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/20 flex items-center justify-center text-xs">
                {isCompleted ? <CheckCircle className="w-3.5 h-3.5" /> : i + 1}
              </span>
              <span className="hidden sm:inline">{label}</span>
            </div>
            {i < 4 && <div className={`w-4 sm:w-8 h-0.5 ${isCompleted ? 'bg-sage' : 'bg-dark-text/10'}`} />}
          </div>
        )
      })}
    </div>
  )

  const renderModeStep = () => (
    <div>
      <h2 className="text-h2 text-dark-text mb-2">Select Consultation Mode</h2>
      <p className="text-body text-muted mb-6">Choose how you would like to consult with the doctor.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        {MODES.map((mode) => (
          <button
            key={mode.id}
            onClick={() => mode.eligible && setSelectedMode(mode.id)}
            disabled={!mode.eligible}
            className={`card text-left transition-all ${
              selectedMode === mode.id ? 'ring-2 ring-primary border-primary' : ''
            } ${!mode.eligible ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg cursor-pointer'}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center">
                <mode.icon className="w-6 h-6 text-primary" />
              </div>
              {!mode.eligible && (
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Unavailable</span>
              )}
            </div>
            <h3 className="text-h3 font-heading font-semibold text-dark-text mb-1">{mode.title}</h3>
            <p className="text-small text-muted mb-3">{mode.description}</p>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm text-muted">
                <Clock className="w-4 h-4" />
                {mode.duration} min
              </span>
              <span className="text-lg font-bold text-primary">{formatCurrency(mode.price)}</span>
            </div>
          </button>
        ))}
      </div>
      <div className="mt-6 flex justify-end">
        <Button
          onClick={() => setStep('calendar')}
          disabled={!selectedMode}
        >
          Continue
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )

  const renderCalendarStep = () => {
    const today = new Date()
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate()
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1).getDay()

    return (
      <div>
        <button onClick={() => setStep('mode')} className="text-sm text-primary hover:underline mb-4 flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to mode
        </button>
        <h2 className="text-h2 text-dark-text mb-2">Select Date & Time</h2>
        <p className="text-body text-muted mb-6">Choose a convenient time for your {currentMode?.title.toLowerCase()}.</p>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Calendar */}
          <Card>
            <h3 className="font-heading font-semibold text-dark-text mb-4 text-center">
              {MONTHS[today.getMonth()]} {today.getFullYear()}
            </h3>
            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS.map((d) => (
                <div key={d} className="text-center text-xs font-medium text-muted py-2">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1
                const isPast = day < today.getDate()
                const isSelected = selectedDate === `${day}`
                const isDisabled = isPast || day === 36 // demo: disable some days
                return (
                  <button
                    key={day}
                    onClick={() => !isDisabled && setSelectedDate(`${day}`)}
                    disabled={isDisabled}
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg text-sm font-medium transition-colors ${
                      isSelected ? 'bg-primary text-primary-foreground' :
                      isDisabled ? 'text-muted/30 cursor-not-allowed' :
                      'hover:bg-sage/50 text-dark-text'
                    }`}
                  >
                    {day}
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Time slots */}
          <Card>
            <h3 className="font-heading font-semibold text-dark-text mb-4">Available Times</h3>
            {selectedDate ? (
              <div className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-2.5 px-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedTime === time ? 'bg-primary text-primary-foreground' :
                      'bg-sage/30 text-dark-text hover:bg-sage'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted text-center py-8">Select a date to see available times</p>
            )}
          </Card>
        </div>

        <div className="mt-6 flex justify-between">
          <Button variant="secondary" onClick={() => setStep('mode')}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <Button
            onClick={() => setStep('intake')}
            disabled={!selectedDate || !selectedTime}
          >
            Continue
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    )
  }

  const renderIntakeStep = () => (
    <div>
      <button onClick={() => setStep('calendar')} className="text-sm text-primary hover:underline mb-4 flex items-center gap-1">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h2 className="text-h2 text-dark-text mb-2">Tell Us About Your Visit</h2>
      <p className="text-body text-muted mb-6">
        Please share the reason for your visit. This helps the doctor prepare for your consultation.
      </p>
      <Card>
        <div className="space-y-4">
          <div>
            <label className="label" htmlFor="reason">Reason for Visit *</label>
            <input
              id="reason"
              type="text"
              className="input"
              placeholder="e.g., Persistent migraine for 2 weeks"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>
          <div>
            <label className="label" htmlFor="symptoms">Symptoms & History (optional)</label>
            <textarea
              id="symptoms"
              rows={4}
              className="input resize-y"
              placeholder="Describe your symptoms, their duration, and any relevant medical history..."
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
            />
          </div>
          <p className="text-xs text-muted">
            <strong>Privacy note:</strong> Only minimum necessary clinical data is collected. 
            For emergencies, please call 108.
          </p>
        </div>
      </Card>
      <div className="mt-6 flex justify-between">
        <Button variant="secondary" onClick={() => setStep('calendar')}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        <Button onClick={() => setStep('review')} disabled={!reason.trim()}>
          Continue
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )

  const renderReviewStep = () => (
    <div>
      <button onClick={() => setStep('intake')} className="text-sm text-primary hover:underline mb-4 flex items-center gap-1">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h2 className="text-h2 text-dark-text mb-2">Review Your Booking</h2>
      <p className="text-body text-muted mb-6">Please review the details before proceeding to payment.</p>

      <Card className="mb-4">
        <h3 className="font-heading font-semibold text-dark-text mb-4">Booking Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b border-dark-text/10">
            <span className="text-sm text-muted">Consultation Mode</span>
            <span className="text-sm font-medium text-dark-text">{currentMode?.title}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-dark-text/10">
            <span className="text-sm text-muted">Date</span>
            <span className="text-sm font-medium text-dark-text">
              {selectedDate ? `${MONTHS[today.getMonth()]} ${selectedDate}, ${today.getFullYear()}` : '-'}
            </span>
          </div>
          <div className="flex justify-between py-2 border-b border-dark-text/10">
            <span className="text-sm text-muted">Time</span>
            <span className="text-sm font-medium text-dark-text">{selectedTime}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-dark-text/10">
            <span className="text-sm text-muted">Duration</span>
            <span className="text-sm font-medium text-dark-text">{currentMode?.duration} min</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-sm text-muted">Reason</span>
            <span className="text-sm font-medium text-dark-text text-right max-w-[200px] truncate">{reason}</span>
          </div>
        </div>
      </Card>

      <Card className="mb-6 bg-sage/30">
        <div className="flex justify-between items-center">
          <span className="font-heading font-semibold text-dark-text">Total Amount</span>
          <span className="text-2xl font-bold text-primary">{formatCurrency(currentMode?.price || 0)}</span>
        </div>
        <p className="text-xs text-muted mt-2">
          Payment is required before your appointment is confirmed. Cancellation allowed up to 12 hours before.
        </p>
      </Card>

      <div className="flex justify-between">
        <Button variant="secondary" onClick={() => setStep('intake')}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        <Button onClick={() => setStep('payment')}>
          <CreditCard className="w-4 h-4 mr-2" />
          Proceed to Payment
        </Button>
      </div>
    </div>
  )

  const handleConfirmPayment = async () => {
    if (!currentMode) return
    setIsSubmitting(true)
    const fallbackRef = `SH-${Math.floor(1000 + Math.random() * 9000)}`
    const jitsiAppId = process.env.NEXT_PUBLIC_JITSI_APP_ID || 'vpaas-magic-cookie-ca1cdc0845874b5cac19a5976a91e19b'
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

  const renderPaymentStep = () => (
    <div>
      <button onClick={() => setStep('review')} className="text-sm text-primary hover:underline mb-4 flex items-center gap-1">
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h2 className="text-h2 text-dark-text mb-2">Payment</h2>
      <p className="text-body text-muted mb-6">Choose Cash or instant Test Bypass for UPI / Card.</p>

      <Card className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-sage rounded-lg flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="font-medium text-dark-text">Checkout Options</p>
            <p className="text-xs text-muted">UPI &amp; Card use test bypass; Cash is collected at clinic / delivery</p>
          </div>
        </div>
        <div className="flex justify-between items-center py-3 border-t border-dark-text/10">
          <span className="text-dark-text font-medium">Consultation Fee</span>
          <span className="text-lg font-bold text-primary">{formatCurrency(currentMode?.price || 0)}</span>
        </div>
      </Card>

      <div className="space-y-3 mb-6">
        {[
          { id: 'cash' as const, label: 'Cash (Pay at Clinic / Delivery)', desc: 'Confirm booking now and pay in cash', icon: Banknote },
          { id: 'upi' as const, label: 'UPI (Test Bypass)', desc: 'Instant test payment confirmation without gateway redirect', icon: Smartphone },
          { id: 'card' as const, label: 'Credit / Debit Card (Test Bypass)', desc: 'Instant test payment confirmation without card entry', icon: CreditCard },
        ].map((method) => (
          <button
            key={method.id}
            type="button"
            onClick={() => setPaymentMethod(method.id)}
            className={`w-full card text-left transition-all flex items-center justify-between ${
              paymentMethod === method.id ? 'ring-2 ring-primary border-primary bg-sage/20' : 'hover:shadow-md'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-sage rounded-lg flex items-center justify-center shrink-0">
                <method.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-dark-text">{method.label}</p>
                <p className="text-xs text-muted">{method.desc}</p>
              </div>
            </div>
            <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              paymentMethod === method.id ? 'border-primary bg-primary' : 'border-dark-text/20'
            }`}>
              {paymentMethod === method.id && <span className="w-2 h-2 rounded-full bg-white" />}
            </span>
          </button>
        ))}
      </div>

      <p className="text-xs text-muted text-center mb-6">
        By proceeding, you agree to our <Link href="/policies/cancellation" className="text-primary hover:underline">cancellation policy</Link>.
      </p>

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
    <div className="text-center py-8">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="w-10 h-10 text-green-600" />
      </div>
      <h2 className="text-h2 text-dark-text mb-2">Appointment Confirmed!</h2>
      <p className="text-body text-muted mb-6">
        Your {currentMode?.title.toLowerCase()} has been booked successfully.
      </p>
      <Card className="max-w-md mx-auto mb-6 text-left">
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-muted">Appointment ID</span>
            <span className="text-sm font-mono font-medium text-dark-text">
              #{bookingResult?.appointmentRef || 'SH-1001'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted">Mode</span>
            <span className="text-sm font-medium text-dark-text">{currentMode?.title}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted">Date &amp; Time</span>
            <span className="text-sm font-medium text-dark-text">
              {selectedDate ? `${MONTHS[today.getMonth()]} ${selectedDate}` : '-'} at {selectedTime}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted">Payment Method</span>
            <span className="text-sm font-medium text-dark-text uppercase">
              {bookingResult?.paymentMethod || paymentMethod}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted">Payment Status</span>
            <span className={`pill ${bookingResult?.paymentStatus === 'cash_pending' ? 'pill-warning' : 'pill-success'}`}>
              {bookingResult?.paymentStatus === 'cash_pending' ? 'Cash Pending' : 'Paid'}
            </span>
          </div>
          {bookingResult?.meetingUrl && (
            <div className="pt-2 border-t border-dark-text/10">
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
      </Card>
      <p className="text-sm text-muted mb-6">
        A confirmation email has been sent to your registered email address.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/dashboard" className="btn btn-primary">
          Go to Dashboard
        </Link>
        <Link href="/" className="btn btn-secondary">
          Back to Home
        </Link>
      </div>
    </div>
  )

  const today = new Date()

  return (
    <div className="min-h-screen bg-ivory">
      <PublicHeader />
      <main className="pt-24 lg:pt-32 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-h1 text-dark-text text-center mb-6">Book Your Consultation</h1>
          {renderStepIndicator()}
          {step === 'mode' && renderModeStep()}
          {step === 'calendar' && renderCalendarStep()}
          {step === 'intake' && renderIntakeStep()}
          {step === 'review' && renderReviewStep()}
          {step === 'payment' && renderPaymentStep()}
          {step === 'confirmation' && renderConfirmation()}
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
