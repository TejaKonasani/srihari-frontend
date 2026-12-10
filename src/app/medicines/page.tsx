import Link from 'next/link'
import { Package, Truck, ArrowLeft } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { Card } from '@/components/ui/Card'

const ORDERS = [
  {
    id: 'MR-001',
    prescriptionId: 'RX-001',
    date: '2026-11-29',
    address: 'Hyderabad, Telangana 500032',
    status: 'In Transit',
    eta: '2-3 business days',
  },
]

export default function MedicinesPage() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-24 lg:pt-32 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/dashboard" className="text-sm text-primary hover:underline inline-flex items-center gap-1 mb-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <h1 className="text-h1 text-dark-text mb-2">Medicine Delivery</h1>
          <p className="text-body text-muted mb-8">Track your homeopathic remedy orders within Hyderabad.</p>

          <div className="space-y-4">
            {ORDERS.map((order) => (
              <Card key={order.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center shrink-0">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-h3 font-semibold text-dark-text">Order {order.id}</h2>
                      <span className="pill pill-info">{order.status}</span>
                    </div>
                    <p className="text-small text-muted">Prescription: {order.prescriptionId} • Ordered {order.date}</p>
                    <p className="text-small text-dark-text mt-1 inline-flex items-center gap-1.5">
                      <Truck className="w-4 h-4 text-primary" />
                      Delivering to {order.address} (ETA: {order.eta})
                    </p>
                  </div>
                </div>
                <Link href="/prescriptions" className="btn btn-secondary">
                  View Prescription
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  )
}
