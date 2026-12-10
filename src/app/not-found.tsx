'use client'

import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-16 lg:pt-20 flex items-center justify-center py-12">
        <div className="text-center px-4 max-w-md">
          <div className="w-24 h-24 bg-sage/50 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-5xl font-heading font-bold text-primary">404</span>
          </div>
          <h1 className="text-h2 text-dark-text mb-3">Page Not Found</h1>
          <p className="text-body text-muted mb-8">
            The page you are looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn btn-primary">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Link>
            <Button variant="secondary" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
