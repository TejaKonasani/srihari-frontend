import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'

export default function CancellationPolicyPage() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-24 lg:pt-32 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-h1 text-dark-text mb-4">Cancellation &amp; Refund Policy</h1>
          <p className="text-small text-muted mb-8">Last updated: December 2026</p>
          <Card className="space-y-6 text-body text-dark-text">
            <section>
              <h2 className="text-h3 font-semibold mb-2">1. Free Rescheduling &amp; Full Refunds</h2>
              <p className="text-muted">
                Cancellations or reschedules requested at least 12 hours before your scheduled appointment time are eligible for a 100% refund or free reschedule.
              </p>
            </section>
            <section>
              <h2 className="text-h3 font-semibold mb-2">2. Late Cancellations</h2>
              <p className="text-muted">
                Cancellations within 12 hours of the appointment or missed appointments without prior notice are generally non-refundable, except in verified technical or medical emergencies.
              </p>
            </section>
            <section>
              <h2 className="text-h3 font-semibold mb-2">3. Refund Processing</h2>
              <p className="text-muted">
                Approved refunds are processed back to the original payment method via Razorpay within 5–7 business days.
              </p>
            </section>
          </Card>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
