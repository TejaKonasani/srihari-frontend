import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'

export default function ConsentPage() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-24 lg:pt-32 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-h1 text-dark-text mb-4">Telemedicine Informed Consent</h1>
          <p className="text-small text-muted mb-8">Last updated: December 2026</p>
          <Card className="space-y-6 text-body text-dark-text">
            <section>
              <h2 className="text-h3 font-semibold mb-2">1. Consent to Online Consultation</h2>
              <p className="text-muted">
                By booking an online video or audio consultation, you consent to receiving homeopathic medical advice remotely via telemedicine from Dr. S. Hari Rao (BHMS).
              </p>
            </section>
            <section>
              <h2 className="text-h3 font-semibold mb-2">2. Limitations of Telemedicine</h2>
              <p className="text-muted">
                Remote consultations do not include physical examination. If your condition requires in-person evaluation or emergency care, the doctor will advise you to seek immediate local medical attention.
              </p>
            </section>
          </Card>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
