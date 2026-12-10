import Link from 'next/link'
import { Eye, EyeOff, Mail, Lock, ArrowRight } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-16 lg:pt-20 flex items-center justify-center py-12">
        <div className="w-full max-w-md px-4">
          <Card>
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-foreground font-heading font-bold text-2xl">S</span>
              </div>
              <h1 className="text-h2 text-dark-text mb-2">Welcome Back</h1>
              <p className="text-small text-muted">Sign in to manage your appointments and prescriptions</p>
            </div>

            <form className="space-y-4">
              <div>
                <label className="label" htmlFor="email">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    id="email"
                    type="email"
                    className="input pl-11"
                    placeholder="you@example.com"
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
                    className="input pl-11 pr-11"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-dark-text"
                    aria-label="Toggle password visibility"
                  >
                    <EyeOff className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-dark-text/20" />
                  <span className="text-dark-text">Remember me</span>
                </label>
                <Link href="/forgot-password" className="text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>

              <Button type="submit" className="w-full">
                Sign In
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-muted">
              Don't have an account?{' '}
              <Link href="/register" className="text-primary font-medium hover:underline">
                Create one
              </Link>
            </div>
          </Card>

          <p className="text-xs text-muted text-center mt-6">
            By signing in, you agree to our{' '}
            <Link href="/policies/privacy" className="text-primary hover:underline">Privacy Policy</Link>
            {' '}and{' '}
            <Link href="/policies/terms" className="text-primary hover:underline">Terms of Service</Link>
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
