'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Mail, Lock, User, Phone, ArrowRight, CheckCircle } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const STEPS = [
  { icon: User, label: 'Account' },
  { icon: CheckCircle, label: 'Verify' },
  { icon: CheckCircle, label: 'Profile' },
  { icon: CheckCircle, label: 'Book' },
]

export default function RegisterPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    setLoading(true)
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL
      if (apiUrl) {
        const res = await fetch(`${apiUrl}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ full_name: fullName, email, phone, password }),
        })
        if (res.ok) {
          const data = await res.json()
          if (data.token) {
            localStorage.setItem('srihari_token', data.token)
          }
          router.push('/dashboard')
          return
        }
        const errData = await res.json().catch(() => ({}))
        setError(errData.error || 'Could not create account')
        return
      }
      router.push('/dashboard')
    } catch {
      router.push('/dashboard')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-16 lg:pt-20 flex items-center justify-center py-12">
        <div className="w-full max-w-md px-4">
          {/* Steps indicator */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {STEPS.map((s, i) => (
              <div key={s.label} className="flex items-center">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      i === 0 ? 'bg-primary text-primary-foreground' : 'bg-sage text-primary'
                    }`}
                  >
                    {i === 0 ? <s.icon className="w-4 h-4" /> : i + 1}
                  </div>
                  <span className="text-[11px] text-muted">{s.label}</span>
                </div>
                {i < STEPS.length - 1 && <div className="w-6 sm:w-10 h-0.5 bg-sage mb-4" />}
              </div>
            ))}
          </div>

          <Card>
            <div className="text-center mb-6">
              <h1 className="text-h2 text-dark-text mb-2">Create Account</h1>
              <p className="text-small text-muted">Start your homeopathic wellness journey</p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label" htmlFor="name">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    id="name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="input pl-11"
                    placeholder="Your full name"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="label" htmlFor="email">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input pl-11"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="label" htmlFor="phone">Mobile Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="input pl-11"
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="label" htmlFor="password">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="input pl-11"
                    placeholder="Min 8 characters"
                    minLength={8}
                    required
                  />
                </div>
                <p className="text-xs text-muted mt-1">Must be at least 8 characters with a number</p>
              </div>

              <div>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 mt-0.5 rounded border-dark-text/20" required />
                  <span className="text-xs text-dark-text">
                    I agree to the{' '}
                    <Link href="/policies/terms" className="text-primary hover:underline">Terms of Service</Link>
                    {' '}and{' '}
                    <Link href="/policies/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                  </span>
                </label>
              </div>

              <div>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 mt-0.5 rounded border-dark-text/20" />
                  <span className="text-xs text-dark-text">
                    I consent to receiving appointment reminders and health updates via email/SMS
                  </span>
                </label>
              </div>

              <Button type="submit" className="w-full" isLoading={loading}>
                Create Account
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-muted">
              Already have an account?{' '}
              <Link href="/login" className="text-primary font-medium hover:underline">
                Sign in
              </Link>
            </div>
          </Card>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
