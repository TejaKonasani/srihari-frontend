'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search, MessageCircle } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { FAQAccordion, type FAQ } from '@/components/ui/FAQAccordion'
import { Button } from '@/components/ui/Button'

const FAQS: FAQ[] = [
  { id: 'b1', category: 'booking', question: 'How do I book a consultation?', answer: 'Click "Book Consultation" on any page, create an account, choose your preferred time slot, and complete payment. You will receive a confirmation with video call details.' },
  { id: 'b2', category: 'booking', question: 'Do I need to create an account?', answer: 'Yes, you need to create an account to book and manage your appointments. Registration takes just 2 minutes.' },
  { id: 'b3', category: 'booking', question: 'How far in advance can I book?', answer: 'You can book appointments up to 2 weeks in advance. Same-day appointments may be available depending on the doctor\'s schedule.' },
  { id: 'b4', category: 'booking', question: 'Can I book for someone else?', answer: 'Yes, you can book on behalf of a family member. During onboarding, you will add their details to your account.' },
  { id: 'c1', category: 'consultation', question: 'What consultation modes are available?', answer: 'We offer video consultations (recommended), audio consultations, and follow-up visits. In-person consultations are currently unavailable until a clinic location is confirmed.' },
  { id: 'c2', category: 'consultation', question: 'Which mode is best for me?', answer: 'Video consultation is recommended for first-time patients as it allows the doctor to observe your condition better. Audio is suitable for quick follow-ups.' },
  { id: 'c3', category: 'consultation', question: 'Can I consult from outside India?', answer: 'Yes, our online consultations are available for patients across India. International availability may vary based on telemedicine regulations.' },
  { id: 'v1', category: 'video', question: 'How do I join a video visit?', answer: '15 minutes before your appointment, you will receive a link. Click it, allow camera and microphone access, and wait in the virtual waiting room until the doctor joins.' },
  { id: 'v2', category: 'video', question: 'What if my video call fails?', answer: 'If you experience technical issues, you can switch to audio mode or reschedule. The consultation will not be charged if it cannot proceed due to technical issues.' },
  { id: 'v3', category: 'video', question: 'Is the video call recorded?', answer: 'No, video consultations are never recorded. Your privacy is our priority.' },
  { id: 'p1', category: 'payment', question: 'How do I pay for the consultation?', answer: 'Payment is made through Razorpay, a secure payment gateway. We accept all major credit/debit cards, UPI, and digital wallets.' },
  { id: 'p2', category: 'payment', question: 'When is payment required?', answer: 'Payment is required before your appointment is confirmed. This ensures your slot is reserved.' },
  { id: 'p3', category: 'payment', question: 'What are the consultation fees?', answer: 'Initial video consultation: ₹500 (30 min), Follow-up video: ₹300 (15 min), Audio consultation: ₹350 (20 min). Fees are subject to change.' },
  { id: 'p4', category: 'payment', question: 'Can I get a refund?', answer: 'Yes, full refunds are available for cancellations made 12+ hours before the appointment. Please review our cancellation policy for details.' },
  { id: 'r1', category: 'prescription', question: 'When will I receive my prescription?', answer: 'Your prescription will be available in your dashboard within 24 hours after the consultation as a downloadable PDF.' },
  { id: 'r2', category: 'prescription', question: 'Can I request medicines through the platform?', answer: 'Yes, you can request medicine delivery directly from your dashboard after receiving your prescription. Delivery is currently available within Hyderabad.' },
  { id: 'r3', category: 'prescription', question: 'How is my prescription delivered?', answer: 'Prescriptions are delivered digitally to your dashboard. You can download and print them as needed.' },
  { id: 'd1', category: 'delivery', question: 'Is medicine delivery available?', answer: 'Yes, we offer medicine delivery within Hyderabad. Shipping fee is ₹60, and delivery takes 2-5 business days.' },
  { id: 'd2', category: 'delivery', question: 'Can I get medicines delivered outside Hyderabad?', answer: 'Currently, medicine delivery is limited to Hyderabad. We are working on expanding delivery to more locations.' },
  { id: 'pr1', category: 'privacy', question: 'How is my health information protected?', answer: 'Your health data is encrypted and stored securely. Only authorized medical staff can access your records. We never share your data with third parties without consent.' },
  { id: 'pr2', category: 'privacy', question: 'Who can see my medical records?', answer: 'Only you and the treating doctor can access your medical records. Practice admin staff have access to appointment and billing information only, not clinical notes.' },
  { id: 'f1', category: 'followup', question: 'How do follow-up appointments work?', answer: 'After your initial consultation, you can schedule follow-ups from your dashboard. Follow-ups are shorter (15 min) and focus on monitoring progress.' },
  { id: 'f2', category: 'followup', question: 'How often should I have follow-ups?', answer: 'The doctor will recommend a follow-up schedule based on your condition. Typically, follow-ups are scheduled 2-4 weeks after the initial consultation.' },
  { id: 't1', category: 'technical', question: 'What do I need for a video consultation?', answer: 'A device with camera and microphone (phone, tablet, or laptop), stable internet connection, and a quiet private space.' },
  { id: 't2', category: 'technical', question: 'Which browsers are supported?', answer: 'We support the latest versions of Chrome, Firefox, Safari, and Edge. For best results, use a desktop or laptop browser.' },
]

const CATEGORIES = [
  { id: 'booking', label: 'Booking' },
  { id: 'consultation', label: 'Consultation Modes' },
  { id: 'video', label: 'Video Joining' },
  { id: 'payment', label: 'Payment' },
  { id: 'prescription', label: 'Prescriptions' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'followup', label: 'Follow-ups' },
  { id: 'technical', label: 'Technical Support' },
]

export default function FAQsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return FAQS
    return FAQS.filter(
      (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
    )
  }, [searchQuery])

  const visibleCategories = useMemo(
    () =>
      CATEGORIES.map((cat) => ({
        ...cat,
        items: filteredFaqs.filter((f) => f.category === cat.id),
      })).filter((cat) => cat.items.length > 0),
    [filteredFaqs]
  )

  return (
    <div className="min-h-screen bg-ivory">
      <PublicHeader />
      <main className="pt-[76px] lg:pt-[84px] pb-12">
        {/* Hero */}
        <section className="bg-gradient-to-br from-sage/30 to-ivory py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-h1 text-dark-text mb-4">Frequently Asked Questions</h1>
            <p className="text-body text-muted max-w-2xl mx-auto mb-8">
              Find answers to common questions about booking, consultations, payments, and more.
            </p>
            <div className="max-w-xl mx-auto">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions..."
                  aria-label="Search questions"
                  className="input pl-12"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Category Quick Links */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 justify-center">
              {visibleCategories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="px-4 py-2 bg-white text-dark-text text-sm rounded-full border border-dark-text/10 hover:border-primary hover:text-primary transition-colors"
                >
                  {cat.label} <span className="text-muted">({cat.items.length})</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Sections */}
        <section className="py-8">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            {visibleCategories.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-body text-muted mb-4">No questions matched &ldquo;{searchQuery}&rdquo;.</p>
                <Button variant="secondary" onClick={() => setSearchQuery('')}>
                  Clear Search
                </Button>
              </div>
            ) : (
              visibleCategories.map((cat) => (
                <div key={cat.id} id={cat.id} className="mb-10 scroll-mt-24">
                  <h2 className="text-h3 font-heading font-semibold text-dark-text mb-4">
                    {cat.label}
                  </h2>
                  <FAQAccordion faqs={cat.items} />
                </div>
              ))
            )}
          </div>
        </section>

        {/* Still have questions */}
        <section className="py-12 sm:py-16 bg-white border-t border-sage">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-h2 text-dark-text mb-4">Still Have Questions?</h2>
            <p className="text-body text-muted mb-8">
              Can&apos;t find the answer you&apos;re looking for? Reach out to our support team.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link href="/contact" className="btn btn-primary">
                <MessageCircle className="w-4 h-4 mr-2" />
                Contact Us
              </Link>
              <Link href="/book" className="btn btn-secondary">
                Book Consultation
              </Link>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
