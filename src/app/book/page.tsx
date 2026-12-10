'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Video,
  Headphones,
  MapPin,
  Clock,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  CreditCard,
  Banknote,
  Smartphone,
  UserCheck,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Bell,
  KeyRound,
} from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/lib/utils'
import {
  API_URL,
  getToken,
  getUser,
  saveLocalAppointment,
  saveLocalPayment,
  setSession,
  type StoredAppointment,
} from '@/lib/api'

type Step = 'mode' | 'calendar' | 'intake' | 'review' | 'payment' | 'confirmation'

const MODES = [
  { id: 'video', icon: Video, title: 'Video Consultation', description: 'Face-to-face via secure video room', duration: 30, price: 500, eligible: true },
  { id: 'audio', icon: Headphones, title: 'Audio Consultation', description: 'Voice consultation for quick follow-ups', duration: 20, price: 350, eligible: true },
  { id: 'followup', icon: Clock, title: 'Follow-up Visit', description: 'Monitor your treatment progress', duration: 15, price: 300, eligible: true },
  { id: 'in-person', icon: MapPin, title: 'In-Person Clinic Visit', description: 'Visit Dr. Srihari at the Hyderabad clinic', duration: 30, price: 500, eligible: true },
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

function parseSlotToDate(year: number, month: number, day: number, slot: string): Date {
  const [timePart, ampm] = slot.split(' ')
  const [hStr, mStr] = timePart.split(':')
  let hours = parseInt(hStr, 10)
  const minutes = parseInt(mStr, 10)
  if (ampm === 'PM' && hours !== 12) hours += 12
  if (ampm === 'AM' && hours === 12) hours = 0
  return new Date(year, month, day, hours, minutes, 0, 0)
}

export default function BookPage() {
  const today = new Date()
  const [step, setStep] = useState<Step>('mode')
  const [selectedMode, setSelectedMode] = useState<string | null>(null)
  const [calMonth, setCalMonth] = useState(today.getMonth())
  const [calYear, setCalYear] = useState(today.getFullYear())
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  // Patient demographics
  const [fullName, setFullName] = useState('')
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Female')
  const [age, setAge] = useState('')
  const [phone, setPhone] = useState('')
  const [sameAsWhatsapp, setSameAsWhatsapp] = useState(true)
  const [whatsapp, setWhatsapp] = useState('')
  const [email, setEmail] = useState('')

  // Visit details
  const [reason, setReason] = useState('')
  const [symptoms, setSymptoms] = useState('')

  // Reschedule mode
  const [rescheduleId, setRescheduleId] = useState<string | null>(null)

  // Payment & result
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cash'>('upi')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [checkoutResult, setCheckoutResult] = useState<{
    appointment: StoredAppointment
    credentials?: { username: string; temporary_password: string; magic_login_url: string }
  } | null>(null)

  useEffect(() => {
    const loggedUser = getUser()
    if (loggedUser) {
      if (loggedUser.full_name) setFullName(loggedUser.full_name)
      if (loggedUser.gender === 'Male' || loggedUser.gender === 'Female' || loggedUser.gender === 'Other') {
        setGender(loggedUser.gender)
      }
      if (loggedUser.age) setAge(String(loggedUser.age))
      if (loggedUser.phone) setPhone(loggedUser.phone)
      if (loggedUser.whatsapp && loggedUser.whatsapp !== loggedUser.phone) {
        setSameAsWhatsapp(false)
        setWhatsapp(loggedUser.whatsapp)
      }
      if (loggedUser.email) setEmail(loggedUser.email)
    }

    const params = new URLSearchParams(window.location.search)
    const modeParam = params.get('mode')
    const reschedParam = params.get('reschedule')
    if (modeParam && MODES.some((m) => m.id === modeParam && m.eligible)) {
      setSelectedMode(modeParam)
    }
    if (reschedParam) {
      setRescheduleId(reschedParam)
      if (!modeParam) setSelectedMode('video')
      setStep('calendar')
    }
  }, [])

  // Ensure cash is never selected for online modes
  useEffect(() => {
    if (selectedMode && selectedMode !== 'in-person' && paymentMethod === 'cash') {
      setPaymentMethod('upi')
    }
  }, [selectedMode, paymentMethod])

  const currentMode = MODES.find((m) => m.id === selectedMode)

  const handleConfirmReschedule = async () => {
    if (!rescheduleId || !selectedDate || !selectedTime) return
    setIsSubmitting(true)
    setErrorMsg('')
    const newIso = parseSlotToDate(calYear, calMonth, selectedDate, selectedTime).toISOString()
    try {
      const token = getToken()
      const res = await fetch(`${API_URL}/api/appointments/${rescheduleId}/reschedule`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ scheduled_at: newIso }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setErrorMsg(data.error || 'Unable to reschedule appointment.')
        return
      }
      if (data.appointment) {
        saveLocalAppointment(data.appointment)
        setCheckoutResult({ appointment: data.appointment })
        setStep('confirmation')
      }
    } catch {
      setErrorMsg('Unable to reach server. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleConfirmPayment = async () => {
    if (!currentMode || !selectedDate || !selectedTime) return
    setIsSubmitting(true)
    setErrorMsg('')
    const scheduledIso = parseSlotToDate(calYear, calMonth, selectedDate, selectedTime).toISOString()
    const finalWhatsapp = sameAsWhatsapp ? phone : whatsapp || phone

    try {
      const res = await fetch(`${API_URL}/api/appointments/guest-checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName.trim(),
          gender,
          age: parseInt(age, 10) || 30,
          phone: phone.trim(),
          whatsapp: finalWhatsapp.trim(),
          email: email.trim(),
          mode: currentMode.id,
          scheduled_at: scheduledIso,
          reason_for_visit: reason.trim(),
          symptoms: symptoms.trim() || undefined,
          payment_method: paymentMethod,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setErrorMsg(data.error || 'Booking failed. Please check your details.')
        return
      }

      if (data.user && data.token) {
        setSession(data.user, data.token)
      }
      if (data.appointment) {
        saveLocalAppointment(data.appointment)
      }
      if (data.payment) {
        saveLocalPayment(data.payment)
      }

      setCheckoutResult({
        appointment: data.appointment,
        credentials: data.credentials,
      })
      setStep('confirmation')
    } catch {
      setErrorMsg('Unable to reach server. Please try again.')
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
                  className={`w-2 sm:w-6 h-0.5 mx-0.5 sm:mx-1 ${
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
        Choose online (Video / Audio / Follow-up) or an In-Person clinic visit.
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        {MODES.map((mode) => {
          const isSelected = selectedMode === mode.id
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => setSelectedMode(mode.id)}
              className={`card text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-2 border-primary bg-sage/30 shadow-card-hover'
                  : 'hover:-translate-y-1 hover:shadow-card-hover'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 bg-sage rounded-2xl flex items-center justify-center text-primary">
                  <mode.icon className="w-6 h-6" />
                </div>
                {isSelected && <span className="pill pill-success">Selected</span>}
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
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate()
    const firstDay = new Date(calYear, calMonth, 1).getDay()
    const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1)
    const isCurrentMonth = calYear === today.getFullYear() && calMonth === today.getMonth()

    const prevMonth = () => {
      if (isCurrentMonth) return
      if (calMonth === 0) {
        setCalMonth(11)
        setCalYear(calYear - 1)
      } else {
        setCalMonth(calMonth - 1)
      }
      setSelectedDate(null)
    }

    const nextMonth = () => {
      if (calMonth === 11) {
        setCalMonth(0)
        setCalYear(calYear + 1)
      } else {
        setCalMonth(calMonth + 1)
      }
      setSelectedDate(null)
    }

    return (
      <div>
        {!rescheduleId && (
          <button
            type="button"
            onClick={() => setStep('mode')}
            className="text-sm font-semibold text-primary hover:underline mb-4 inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Mode
          </button>
        )}
        <h2 className="text-h2 text-primary-deep text-[28px] mb-1">
          {rescheduleId ? 'Select New Date & Time' : 'Select Date & Time'}
        </h2>
        <p className="text-body text-muted mb-6">
          Choose a convenient date and an available time slot (IST).
        </p>

        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-800">
            {errorMsg}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={prevMonth}
                disabled={isCurrentMonth}
                className="p-1.5 rounded-lg hover:bg-sage/60 disabled:opacity-35"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-5 h-5 text-primary-deep" />
              </button>
              <h3 className="text-h3 text-primary-deep">
                {MONTHS[calMonth]} {calYear}
              </h3>
              <button
                type="button"
                onClick={nextMonth}
                className="p-1.5 rounded-lg hover:bg-sage/60"
                aria-label="Next month"
              >
                <ChevronRight className="w-5 h-5 text-primary-deep" />
              </button>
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
                const isPast = isCurrentMonth && date < today.getDate()
                const isSelected = selectedDate === date
                return (
                  <button
                    key={date}
                    type="button"
                    disabled={isPast}
                    onClick={() => setSelectedDate(date)}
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

          <div className="card">
            <h3 className="text-h3 text-primary-deep mb-1">Available Time Slots</h3>
            <p className="text-xs text-muted mb-4">
              {selectedDate
                ? `${MONTHS[calMonth]} ${selectedDate}, ${calYear}`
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
          {!rescheduleId ? (
            <Button variant="secondary" onClick={() => setStep('mode')}>
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
          ) : (
            <Link href="/appointments" className="btn btn-secondary">
              Cancel
            </Link>
          )}
          {rescheduleId ? (
            <Button
              onClick={handleConfirmReschedule}
              disabled={!selectedDate || !selectedTime}
              isLoading={isSubmitting}
            >
              Confirm New Date &amp; Time
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={() => setStep('intake')} disabled={!selectedDate || !selectedTime}>
              Continue to Patient Details
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    )
  }

  const isIntakeValid =
    fullName.trim().length >= 2 &&
    Boolean(age) &&
    phone.trim().length >= 6 &&
    (sameAsWhatsapp || whatsapp.trim().length >= 6) &&
    email.includes('@') &&
    reason.trim().length >= 2

  const renderIntakeStep = () => (
    <div>
      <button
        type="button"
        onClick={() => setStep('calendar')}
        className="text-sm font-semibold text-primary hover:underline mb-4 inline-flex items-center gap-1"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>
      <h2 className="text-h2 text-primary-deep text-[28px] mb-2">Patient &amp; Visit Details</h2>
      <p className="text-body text-muted mb-6">
        No prior sign-up needed. Enter your details below—we will automatically create your patient portal access after confirmation.
      </p>

      <div className="card space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="patient-name">Full Name *</label>
            <input
              id="patient-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="input"
              placeholder="Patient full name"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="patient-gender">Gender *</label>
            <select
              id="patient-gender"
              value={gender}
              onChange={(e) => setGender(e.target.value as 'Male' | 'Female' | 'Other')}
              className="input"
            >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="patient-age">Age (Years) *</label>
            <input
              id="patient-age"
              type="number"
              min={1}
              max={120}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="input"
              placeholder="e.g., 32"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="patient-phone">Phone Number *</label>
            <input
              id="patient-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input"
              placeholder="+91 98765 43210"
              required
            />
          </div>

          <div>
            <label className="label" htmlFor="patient-email">Email ID *</label>
            <input
              id="patient-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              placeholder="you@example.com"
              required
            />
          </div>
        </div>

        <div className="pt-1">
          <label className="inline-flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={sameAsWhatsapp}
              onChange={(e) => setSameAsWhatsapp(e.target.checked)}
              className="w-4 h-4 rounded border-botanical-border text-primary focus:ring-primary"
            />
            <span className="text-sm font-medium text-primary-deep">
              Same number as WhatsApp
            </span>
          </label>
        </div>

        {!sameAsWhatsapp && (
          <div>
            <label className="label" htmlFor="patient-whatsapp">WhatsApp Number *</label>
            <input
              id="patient-whatsapp"
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="input"
              placeholder="+91 98765 43210"
              required
            />
          </div>
        )}

        <div className="pt-2 border-t border-botanical-border space-y-4">
          <div>
            <label className="label" htmlFor="reason">What happened / Reason for Visit *</label>
            <input
              id="reason"
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="input"
              placeholder="e.g., Recurring migraine, sinusitis, skin allergy"
              required
            />
          </div>
          <div>
            <label className="label" htmlFor="symptoms">Symptoms &amp; History (Optional)</label>
            <textarea
              id="symptoms"
              rows={3}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="input min-h-[100px]"
              placeholder="Describe duration, triggers, or current medications..."
            />
          </div>
        </div>

        <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-sage/45 text-xs text-primary-deep">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <span>Your personal and clinical details are encrypted and shared only with Dr. S. Hari Rao.</span>
        </div>
      </div>

      <div className="mt-6 flex justify-between">
        <Button variant="secondary" onClick={() => setStep('calendar')}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
        <Button onClick={() => setStep('review')} disabled={!isIntakeValid}>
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
        Verify your patient details and appointment slot before payment.
      </p>

      <div className="card mb-4 space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-[1.5px] text-olive-sage mb-1">
          Patient Information
        </p>
        <div className="flex justify-between py-1.5 border-b border-botanical-border text-sm">
          <span className="text-muted">Patient</span>
          <span className="font-semibold text-primary-deep">
            {fullName} ({gender}, {age} yrs)
          </span>
        </div>
        <div className="flex justify-between py-1.5 border-b border-botanical-border text-sm">
          <span className="text-muted">Phone / WhatsApp</span>
          <span className="font-semibold text-primary-deep">
            {phone} / {sameAsWhatsapp ? phone : whatsapp}
          </span>
        </div>
        <div className="flex justify-between py-1.5 border-b border-botanical-border text-sm">
          <span className="text-muted">Email</span>
          <span className="font-semibold text-primary-deep">{email}</span>
        </div>
        <div className="flex justify-between py-1.5 border-b border-botanical-border text-sm">
          <span className="text-muted">Consultation Mode</span>
          <span className="font-semibold text-primary-deep">{currentMode?.title}</span>
        </div>
        <div className="flex justify-between py-1.5 border-b border-botanical-border text-sm">
          <span className="text-muted">Date &amp; Time</span>
          <span className="font-semibold text-primary-deep">
            {selectedDate ? `${MONTHS[calMonth]} ${selectedDate}, ${calYear}` : '-'} at {selectedTime} IST
          </span>
        </div>
        <div className="flex justify-between py-1.5 text-sm">
          <span className="text-muted">Reason</span>
          <span className="font-semibold text-primary-deep text-right max-w-[240px] truncate">
            {reason}
          </span>
        </div>
      </div>

      <div className="card bg-sage/40 mb-6 flex items-center justify-between">
        <div>
          <p className="font-semibold text-primary-deep">Total Consultation Fee</p>
          <p className="text-xs text-muted">
            Reschedule allowed up to 4 days before &bull; Cancel allowed up to 1 day before
          </p>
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
          Proceed to Payment
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )

  const renderPaymentStep = () => {
    const isInPerson = selectedMode === 'in-person'
    const methods = [
      ...(isInPerson
        ? [
            {
              id: 'cash' as const,
              label: 'Cash (Pay at Clinic)',
              desc: 'Pay in cash at the clinic; login & invoice are sent once clinic confirms payment',
              icon: Banknote,
            },
          ]
        : []),
      {
        id: 'upi' as const,
        label: 'UPI (Test Bypass)',
        desc: 'Instant payment confirmation with invoice & portal access',
        icon: Smartphone,
      },
      {
        id: 'card' as const,
        label: 'Credit / Debit Card (Test Bypass)',
        desc: 'Instant payment confirmation with invoice & portal access',
        icon: CreditCard,
      },
    ]

    return (
      <div>
        <button
          type="button"
          onClick={() => setStep('review')}
          className="text-sm font-semibold text-primary hover:underline mb-4 inline-flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <h2 className="text-h2 text-primary-deep text-[28px] mb-2">Payment</h2>
        <p className="text-body text-muted mb-6">
          {isInPerson
            ? 'For In-Person visits, choose UPI, Card, or Cash at Clinic.'
            : 'Online consultations (Video / Audio / Follow-up) require UPI or Card prepayment.'}
        </p>

        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-800">
            {errorMsg}
          </div>
        )}

        <div className="space-y-3 mb-6">
          {methods.map((method) => (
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
              ? `Reserve Clinic Visit (${formatCurrency(currentMode?.price || 0)} Cash)`
              : `Pay ${formatCurrency(currentMode?.price || 0)} (${paymentMethod.toUpperCase()})`}
          </Button>
        </div>
      </div>
    )
  }

  const renderConfirmation = () => {
    const apt = checkoutResult?.appointment
    const creds = checkoutResult?.credentials
    const isCashPending = apt?.payment_status === 'cash_pending'
    const formattedDate = apt?.scheduled_at
      ? new Date(apt.scheduled_at).toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
          timeZone: 'Asia/Kolkata',
        })
      : '-'

    return (
      <div className="text-center py-4">
        <div className="w-16 h-16 bg-sage rounded-full flex items-center justify-center mx-auto mb-5 text-primary">
          <CheckCircle className="w-9 h-9" />
        </div>
        <h2 className="text-h2 text-primary-deep text-[30px] mb-2">
          {rescheduleId
            ? 'Appointment Rescheduled!'
            : isCashPending
            ? 'Clinic Visit Reserved!'
            : 'Appointment Confirmed!'}
        </h2>
        <p className="text-body text-muted mb-6">
          {isCashPending
            ? 'Your appointment details and 30-minute early clinic arrival instructions have been sent to your email.'
            : 'Confirmation, invoice, and your patient portal access have been sent to your email.'}
        </p>

        <div className="card max-w-lg mx-auto mb-6 text-left space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted">Appointment ID</span>
            <span className="font-mono font-bold text-primary-deep">#{apt?.appointment_ref}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Mode</span>
            <span className="font-semibold text-primary-deep capitalize">{apt?.mode}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Date &amp; Time</span>
            <span className="font-semibold text-primary-deep">{formattedDate} IST</span>
          </div>
          {apt?.invoice_number && (
            <div className="flex justify-between text-sm">
              <span className="text-muted">Invoice No</span>
              <span className="font-mono font-semibold text-primary-deep">{apt.invoice_number}</span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span className="text-muted">Payment Status</span>
            <span className={`pill ${isCashPending ? 'pill-warning' : 'pill-success'}`}>
              {isCashPending ? `Cash Due at Clinic (${formatCurrency(apt?.price_inr)})` : 'Paid'}
            </span>
          </div>

          {apt?.mode === 'in-person' && (
            <div className="p-3.5 rounded-2xl bg-champagne/45 text-xs text-primary-deep">
              <strong>Clinic Arrival Instructions:</strong> Please arrive at the clinic{' '}
              <strong>30 minutes before</strong> your scheduled time (Block A1-701, MyScape MEA, Financial District, Hyderabad 500032).
              {isCashPending && ' Your invoice and portal login credentials will be sent after cash payment is marked paid at the clinic.'}
            </div>
          )}

          {apt?.portal_room_path && !isCashPending && (
            <div className="pt-2 border-t border-botanical-border">
              <Link href={apt.portal_room_path} className="btn btn-secondary w-full text-sm">
                <Video className="w-4 h-4 mr-2" />
                Consultation Room Link (Opens at Scheduled Time)
              </Link>
            </div>
          )}

          {creds && (
            <div className="p-4 rounded-2xl bg-sage/50 border border-fresh-sage space-y-2 text-xs text-primary-deep">
              <p className="font-bold flex items-center gap-1.5">
                <KeyRound className="w-4 h-4 text-primary" />
                Patient Portal Credentials (Also sent to Email)
              </p>
              <p><strong>Username (Phone):</strong> {creds.username}</p>
              <p><strong>Temporary Password:</strong> {creds.temporary_password}</p>
              <Link href={creds.magic_login_url} className="btn btn-primary w-full text-xs mt-2">
                One-Click Auto-Login to Dashboard
              </Link>
            </div>
          )}

          {apt?.reminders && apt.reminders.length > 0 && !isCashPending && (
            <div className="pt-2 border-t border-botanical-border">
              <p className="text-xs font-semibold text-primary-deep flex items-center gap-1.5 mb-2">
                <Bell className="w-3.5 h-3.5 text-primary" />
                Scheduled Email Reminders
              </p>
              <div className="flex flex-wrap gap-1.5">
                {apt.reminders.map((r) => (
                  <span key={r.offset_label} className="pill pill-info">
                    {r.label}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {!isCashPending && (
            <Link href="/dashboard" className="btn btn-primary">
              Go to Patient Dashboard
            </Link>
          )}
          <Link href="/" className="btn btn-secondary">
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-[76px] lg:pt-[84px]">
        <BotanicalBackground intensity="section" className="border-b border-botanical-border/70">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 text-center space-y-5">
            <div>
              <h1 className="text-h1 text-primary-deep mb-2">Book Your Consultation</h1>
              <p className="text-body text-muted">
                Get personalized homeopathic care from the comfort of your home or in clinic.
              </p>
            </div>
            {renderStepIndicator()}
          </div>
        </BotanicalBackground>

        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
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
