export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'https://srihari-backend.onrender.com'

export interface StoredUser {
  id: string
  email: string
  full_name: string
  phone?: string
  role: string
}

export interface StoredAppointment {
  id: string
  appointment_ref: string
  mode: string
  status: string
  payment_status: string
  payment_method?: string
  scheduled_at: string
  duration_minutes: number
  price_inr: number
  reason_for_visit?: string
  meeting_url?: string
  created_at: string
}

export interface StoredPayment {
  id: string
  payment_ref: string
  appointment_id?: string
  amount_inr: number
  payment_method: string
  status: string
  created_at: string
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('srihari_token')
}

export function getUser(): StoredUser | null {
  if (typeof window === 'undefined') return null
  const raw = localStorage.getItem('srihari_user')
  if (!raw) return null
  try {
    return JSON.parse(raw) as StoredUser
  } catch {
    return null
  }
}

export function setSession(user: StoredUser, token: string): void {
  if (typeof window === 'undefined') return
  localStorage.setItem('srihari_user', JSON.stringify(user))
  localStorage.setItem('srihari_token', token)
}

export function clearSession(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem('srihari_user')
  localStorage.removeItem('srihari_token')
}

export function saveLocalAppointment(apt: StoredAppointment): void {
  if (typeof window === 'undefined') return
  const existing = getLocalAppointments()
  const updated = [apt, ...existing.filter((a) => a.id !== apt.id)]
  localStorage.setItem('srihari_appointments', JSON.stringify(updated))
}

export function getLocalAppointments(): StoredAppointment[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem('srihari_appointments') || '[]') as StoredAppointment[]
  } catch {
    return []
  }
}

export function saveLocalPayment(pay: StoredPayment): void {
  if (typeof window === 'undefined') return
  const existing = getLocalPayments()
  const updated = [pay, ...existing.filter((p) => p.id !== pay.id)]
  localStorage.setItem('srihari_payments', JSON.stringify(updated))
}

export function getLocalPayments(): StoredPayment[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem('srihari_payments') || '[]') as StoredPayment[]
  } catch {
    return []
  }
}
