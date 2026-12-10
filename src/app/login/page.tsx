'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Mail, Lock, ArrowRight, Video, Leaf, HeartHandshake } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { BrandWordmark } from '@/components/brand/BrandWordmark'
import { Button } from '@/components/ui/Button'
import { API_URL, setSession } from '@/lib/api'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.token && data.user) {
        setSession(data.user, data.token)
        router.push('/dashboard')
        return
      }
      setError(data.error || 'Invalid email or password')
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
              <div className="hidden md:block lg:col-span-6 space-y-6">
                <BrandWordmark size="lg" href="" />
                <h1 className="text-hero text-primary-deep text-[40px] lg:text-[52px]">
                  Welcome Back
                </h1>
                <p className="text-body text-muted max-w-md">
                  Sign in to manage your consultations, prescriptions, and personalized homeopathic wellness journey.
                </p>

                <div className="space-y-3 pt-1">
                  {[
                    { icon: Video, label: 'Online Consultations' },
                    { icon: Leaf, label: 'Personalized Care' },
                    { icon: HeartHandshake, label: 'Holistic Wellness' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-2xl bg-sage flex items-center justify-center text-primary">
                        <item.icon className="w-5 h-5" />
                      </span>
                      <span className="text-sm font-semibold text-primary-deep">{item.label}</span>
                    </div>
                  ))}
                </div>

                <div className="hidden lg:block max-w-md rounded-[24px] overflow-hidden border border-botanical-border shadow-card">
                  <img
                    src="/images/hero-remedies.jpg"
                    alt="Homeopathic remedies and botanicals"
                    className="w-full h-48 object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 w-full max-w-md mx-auto">
                <div className="card bg-white/95 backdrop-blur-sm p-6 sm:p-8 shadow-card-hover">
                  <div className="text-center mb-6">
                    <div className="md:hidden mb-3">
                      <BrandWordmark size="sm" href="" />
                    </div>
                    <h2 className="text-h2 text-primary-deep text-[28px] mb-1">
                      Patient Login
                    </h2>
                    <p className="text-small text-muted">
                      Access your appointments, consultations, and wellness plan.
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
                      <label className="label" htmlFor="email">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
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
                      <label className="label" htmlFor="password">Password</label>
                      <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                        <input
                          id="password"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="input pl-11 pr-11"
                          placeholder="Enter your password"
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
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 rounded border-botanical-border text-primary focus:ring-primary" />
                        <span className="text-dark-text">Remember me</span>
                      </label>
                      <Link href="/forgot-password" className="text-primary font-semibold hover:underline">
                        Forgot password?
                      </Link>
                    </div>

                    <Button type="submit" className="w-full" isLoading={loading}>
                      Sign In
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </form>

                  <div className="mt-6 pt-5 border-t border-botanical-border text-center space-y-3">
                    <p className="text-xs text-muted">New to Dr. Srihari&rsquo;s?</p>
                    <Link href="/register" className="btn btn-secondary w-full">
                      Create Patient Account
                    </Link>
                  </div>
                </div>

                <p className="text-xs text-muted text-center mt-5">
                  By signing in, you agree to our{' '}
                  <Link href="/policies/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                  {' '}and{' '}
                  <Link href="/policies/terms" className="text-primary hover:underline">Terms of Service</Link>.
                </p>
              </div>
            </div>
          </div>
        </BotanicalBackground>
      </main>
      <PublicFooter />
    </div>
  )
}
