import Link from 'next/link'
import { FileText, ArrowLeft, Calendar, CheckCircle } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'

const PRESCRIPTIONS = [
  {
    id: 'RX-001',
    date: '2026-11-28',
    doctor: 'Dr. Srihari',
    diagnosis: 'Constitutional Homeopathic Care â€” Migraine Support',
    remedies: ['Belladonna 30C â€” 4 pills twice daily for 14 days', 'Nux Vomica 200C â€” 1 dose at bedtime'],
    status: 'Active',
  },
]

export default function PrescriptionsPage() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-24 lg:pt-32 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="text-sm text-primary hover:underline inline-flex items-center gap-1 mb-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-h1 text-dark-text mb-8">My Prescriptions</h1>

          <div className="space-y-4">
            {PRESCRIPTIONS.map((rx) => (
              <Card key={rx.id}>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 bg-sage rounded-xl flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-h3 font-semibold text-dark-text">{rx.id}</h2>
                        <span className="pill pill-success">{rx.status}</span>
                      </div>
                      <p className="text-small text-muted">{rx.doctor} â€¢ <Calendar className="w-3.5 h-3.5 inline mr-1" />{rx.date}</p>
                    </div>
                  </div>
                  <Link href="/medicines" className="btn btn-primary">
                    Request Medicine Delivery
                  </Link>
                </div>
                <p className="text-sm font-medium text-dark-text mb-3">{rx.diagnosis}</p>
                <ul className="space-y-2">
                  {rx.remedies.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-small text-muted">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
