import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-24 lg:pt-32 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-h1 text-dark-text mb-4">Privacy Policy</h1>
          <p className="text-small text-muted mb-8">Last updated: December 2026</p>
          <Card className="space-y-6 text-body text-dark-text">
            <section>
              <h2 className="text-h3 font-semibold mb-2">1. Information We Collect</h2>
              <p className="text-muted">
                We collect personal and health information you provide when registering, booking consultations, or requesting medicine delivery, including your name, contact details, medical history, and prescription records.
              </p>
            </section>
            <section>
              <h2 className="text-h3 font-semibold mb-2">2. How We Use Your Data</h2>
              <p className="text-muted">
                Your information is used strictly to deliver homeopathic consultations, issue digital prescriptions, coordinate medicine delivery, and send appointment reminders.
              </p>
            </section>
            <section>
              <h2 className="text-h3 font-semibold mb-2">3. Confidentiality &amp; Security</h2>
              <p className="text-muted">
                Video consultations are never recorded. Clinical notes are accessible only to you and your treating physician. Data is encrypted in transit and at rest.
              </p>
            </section>
          </Card>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
