'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { CreditCard, ArrowLeft, CheckCircle } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'
import { formatCurrency } from '@/lib/utils'
import { API_URL, getLocalPayments, getToken } from '@/lib/api'

interface PaymentRow {
  id: string
  ref: string
  description: string
  date: string
  amount: number
  method: string
  status: string
}

const DEFAULT_PAYMENTS: PaymentRow[] = [
  {
    id: 'PAY-1002',
    ref: 'PAY-1002',
    description: 'Video Consultation (SH-4521)',
    date: '2026-12-08',
    amount: 500,
    method: 'Razorpay UPI',
    status: 'Paid',
  },
]

export default function PaymentsPage() {
  const [payments, setPayments] = useState<PaymentRow[]>(DEFAULT_PAYMENTS)

  useEffect(() => {
    const mapItems = (items: ReturnType<typeof getLocalPayments>): PaymentRow[] =>
      items.map((p) => ({
        id: p.id,
        ref: p.payment_ref,
        description: `Consultation Payment (${p.payment_method.toUpperCase()})`,
        date: new Date(p.created_at).toLocaleDateString('en-IN'),
        amount: p.amount_inr,
        method: p.payment_method.toUpperCase(),
        status: p.status === 'cash_pending' ? 'Cash Pending' : 'Paid',
      }))

    const local = getLocalPayments()
    if (local.length > 0) {
      setPayments([...mapItems(local), ...DEFAULT_PAYMENTS])
    }

    const token = getToken()
    if (token) {
      fetch(`${API_URL}/api/payments`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data?.payments?.length > 0) {
            setPayments([...mapItems(data.payments), ...DEFAULT_PAYMENTS])
          }
        })
        .catch(() => {})
    }
  }, [])

  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-24 lg:pt-32 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="text-sm text-primary hover:underline inline-flex items-center gap-1 mb-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-h1 text-dark-text mb-8">Payment History</h1>

          <div className="space-y-4">
            {payments.map((p) => (
              <Card key={p.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center shrink-0">
                    <CreditCard className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-h3 font-semibold text-dark-text">{p.description}</h2>
                      <span className={`pill inline-flex items-center gap-1 ${
                        p.status === 'Cash Pending' ? 'pill-warning' : 'pill-success'
                      }`}>
                        <CheckCircle className="w-3 h-3" />
                        {p.status}
                      </span>
                    </div>
                    <p className="text-small text-muted">{p.ref} • {p.date} • {p.method}</p>
                  </div>
                </div>
                <div className="text-xl font-bold text-primary">
                  {formatCurrency(p.amount)}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
