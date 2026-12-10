import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-24 lg:pt-32 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-h1 text-dark-text mb-4">Terms of Service</h1>
          <p className="text-small text-muted mb-8">Last updated: December 2026</p>
          <Card className="space-y-6 text-body text-dark-text">
            <section>
              <h2 className="text-h3 font-semibold mb-2">1. Telemedicine Scope</h2>
              <p className="text-muted">
                Srihari Homeopathy provides non-emergency online homeopathic consultations. For medical emergencies, please call 108 or visit the nearest hospital immediately.
              </p>
            </section>
            <section>
              <h2 className="text-h3 font-semibold mb-2">2. Appointments &amp; Payments</h2>
              <p className="text-muted">
                Consultation slots are confirmed upon successful payment via Razorpay. Patients are requested to join the virtual waiting room 5–10 minutes before the scheduled time.
              </p>
            </section>
            <section>
              <h2 className="text-h3 font-semibold mb-2">3. Prescriptions</h2>
              <p className="text-muted">
                Digital prescriptions are issued solely for the registered patient based on the clinical evaluation during the consultation.
              </p>
            </section>
          </Card>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
