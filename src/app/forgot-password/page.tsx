'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { Button } from '@/components/ui/Button'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-[76px] lg:pt-[84px]">
        <BotanicalBackground intensity="calm" className="min-h-[calc(100vh-84px)] flex items-center justify-center py-12">
          <div className="w-full max-w-md px-4">
            <div className="card bg-white/95 p-6 sm:p-8 shadow-card-hover">
              {submitted ? (
                <div className="text-center py-3">
                  <div className="w-14 h-14 bg-sage rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-7 h-7 text-primary" />
                  </div>
                  <h1 className="text-h2 text-primary-deep text-[28px] mb-2">Check Your Email</h1>
                  <p className="text-small text-muted mb-6">
                    If an account exists for{' '}
                    <span className="font-semibold text-primary-deep">{email}</span>, password reset instructions have been sent.
                  </p>
                  <Link href="/login" className="btn btn-primary w-full">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Login
                  </Link>
                </div>
              ) : (
                <>
                  <div className="text-center mb-6">
                    <h1 className="text-h2 text-primary-deep text-[28px] mb-2">Reset Password</h1>
                    <p className="text-small text-muted">
                      Enter your registered email address and we&rsquo;ll send you a reset link.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="label" htmlFor="reset-email">Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                        <input
                          id="reset-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="input pl-11"
                          placeholder="you@example.com"
                          required
                        />
                      </div>
                    </div>

                    <Button type="submit" className="w-full">
                      Send Reset Link
                    </Button>
                  </form>

                  <div className="mt-6 text-center text-sm">
                    <Link href="/login" className="text-primary font-semibold hover:underline inline-flex items-center gap-1.5">
                      <ArrowLeft className="w-4 h-4" />
                      Back to Login
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </BotanicalBackground>
      </main>
      <PublicFooter />
    </div>
  )
}
