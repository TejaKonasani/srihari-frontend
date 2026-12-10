'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Mail,
  Lock,
  User,
  Phone,
  ArrowRight,
  Eye,
  EyeOff,
  CalendarCheck,
  FileText,
  HeartPulse,
  Leaf,
} from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { BrandWordmark } from '@/components/brand/BrandWordmark'
import { Button } from '@/components/ui/Button'
import { API_URL, setSession } from '@/lib/api'

export default function RegisterPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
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
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: fullName, email, phone, password }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.token && data.user) {
        setSession(data.user, data.token)
        router.push('/dashboard')
        return
      }
      setError(data.error || 'Could not create account')
    } catch {
      setError('Unable to reach server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-[76px] lg:pt-[84px]">
        <BotanicalBackground intensity="hero" className="min-h-[calc(100vh-84px)] flex items-center py-10 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Botanical Column */}
              <div className="hidden md:block lg:col-span-6 space-y-6">
                <p className="font-body font-bold text-xs uppercase tracking-[2px] text-olive-sage">
                  Welcome to
                </p>
                <h1 className="text-hero text-primary-deep text-[38px] lg:text-[50px]">
                  Dr. Srihari&rsquo;s Homeopathy
                </h1>
                <p className="text-body text-muted max-w-md">
                  Create your account to book consultations, manage your appointments, receive prescriptions, and continue your wellness journey.
                </p>

                <div className="space-y-3 pt-1">
                  {[
                    {
                      icon: CalendarCheck,
                      title: 'Book Consultations Online',
                      desc: 'Video, audio, or follow-up visits',
                    },
                    {
                      icon: FileText,
                      title: 'Get Digital Prescriptions',
                      desc: 'Personalized homeopathic care',
                    },
                    {
                      icon: HeartPulse,
                      title: 'Track Your Wellness',
                      desc: 'Appointments, history & care plan',
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-2xl bg-sage flex items-center justify-center text-primary shrink-0">
                        <item.icon className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-primary-deep">{item.title}</p>
                        <p className="text-xs text-muted">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="hidden lg:block max-w-lg -ml-4 pt-2">
                  <img
                    src="/images/hero-remedies.jpg"
                    alt="Homeopathic remedy bottles and chamomile flowers"
                    className="w-full h-52 object-cover"
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(closest-side at 50% 52%, #000 44%, rgba(0,0,0,0.55) 72%, transparent 100%)',
                      maskImage:
                        'radial-gradient(closest-side at 50% 52%, #000 44%, rgba(0,0,0,0.55) 72%, transparent 100%)',
                    }}
                  />
                </div>
              </div>

              {/* Right Create Account Card */}
              <div className="lg:col-span-5 lg:col-start-8 w-full max-w-md mx-auto lg:ml-auto lg:mr-0">
                <div className="card bg-white/95 backdrop-blur-sm p-6 sm:p-8 shadow-card-hover">
                  <div className="text-center mb-6">
                    <div className="flex justify-center mb-2">
                      <Leaf className="w-6 h-6 text-olive-sage" aria-hidden="true" />
                    </div>
                    <div className="md:hidden mb-3">
                      <BrandWordmark size="sm" href="" />
                    </div>
                    <h2 className="text-h2 text-primary-deep text-[28px] mb-1">
                      Create Your Account
                    </h2>
                    <p className="text-small text-muted">
                      Start your homeopathic wellness journey
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="mb-4 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-800"
                    >
                      {error}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="label" htmlFor="name">Full Name *</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                        <input
                          id="name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="input pl-11"
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="label" htmlFor="email">Email Address *</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="input pl-11"
                          placeholder="Enter your email address"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="label" htmlFor="phone">Mobile Number *</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                        <input
                          id="phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="input pl-11"
                          placeholder="+91 98765 43210"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="label" htmlFor="password">Password *</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                        <input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="input pl-11 pr-11"
                          placeholder="Create a password"
                          minLength={8}
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="touch-target absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center text-muted hover:text-primary-deep rounded-lg"
                          aria-label="Toggle password visibility"
                        >
                          {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                        </button>
                      </div>
                      <p className="text-xs text-muted mt-1">
                        Use at least 8 characters with a number and a letter.
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 mt-0.5 rounded border-botanical-border text-primary focus:ring-primary"
                          required
                        />
                        <span className="text-xs text-dark-text leading-relaxed">
                          I agree to the{' '}
                          <Link href="/policies/terms" className="text-primary font-semibold hover:underline">
                            Terms of Service
                          </Link>{' '}
                          and{' '}
                          <Link href="/policies/privacy" className="text-primary font-semibold hover:underline">
                            Privacy Policy
                          </Link>
                        </span>
                      </label>

                      <label className="flex items-start gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 mt-0.5 rounded border-botanical-border text-primary focus:ring-primary"
                        />
                        <span className="text-xs text-dark-text leading-relaxed">
                          I consent to receiving appointment reminders and health updates via email/SMS
                        </span>
                      </label>
                    </div>

                    <Button type="submit" className="w-full" isLoading={loading}>
                      Create Account
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </form>

                  <div className="mt-6 pt-4 border-t border-botanical-border text-center text-sm text-muted">
                    Already have an account?{' '}
                    <Link href="/login" className="text-primary font-semibold hover:underline">
                      Sign in
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </BotanicalBackground>
      </main>
      <PublicFooter />
    </div>
  )
}
