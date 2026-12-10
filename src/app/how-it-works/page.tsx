import Link from 'next/link'
import { CheckCircle, ArrowRight, UserPlus, Calendar, CreditCard, Video, FileText } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const STEPS = [
  {
    icon: UserPlus,
    title: 'Create Your Account',
    description: 'Sign up with your email and mobile number. Complete a brief health profile so the doctor can prepare for your visit.',
    detail: 'Takes about 2 minutes',
  },
  {
    icon: Calendar,
    title: 'Choose a Time Slot',
    description: 'Browse available appointments and select a date and time that works for you. Slots are available Mon–Sat, 9 AM to 6 PM IST.',
    detail: 'Flexible scheduling',
  },
  {
    icon: CreditCard,
    title: 'Confirm Your Booking',
    description: 'Review your consultation fee and confirm via Cash or test payment bypass before your appointment is scheduled.',
    detail: 'Transparent fee confirmation',
  },
  {
    icon: Video,
    title: 'Join Your Consultation',
    description: 'At your scheduled time, join the secure video room. The doctor will see you promptly. You can test your camera and mic beforehand.',
    detail: 'Secure video platform',
  },
  {
    icon: FileText,
    title: 'Receive Your Prescription',
    description: 'After the consultation, your personalized prescription and treatment plan will be available in your dashboard for download.',
    detail: 'Within 24 hours',
  },
]

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PublicHeader />
      <main className="pt-16 lg:pt-20 pb-12">
        {/* Hero */}
        <section className="bg-gradient-to-br from-sage/30 to-ivory py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-h1 text-dark-text mb-4">How It Works</h1>
            <p className="text-body text-muted max-w-2xl mx-auto">
              Getting homeopathic care is simple. Follow these five easy steps to book 
              your consultation and start your wellness journey.
            </p>
          </div>
        </section>

        {/* Steps */}
        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-6 sm:space-y-8">
              {STEPS.map((step, i) => (
                <div key={i} className="relative">
                  {i < STEPS.length - 1 && (
                    <div className="hidden sm:block absolute left-8 top-16 w-0.5 h-full bg-sage -z-10" />
                  )}
                  <Card className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                      <step.icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-2">
                        <h2 className="text-h3 font-heading font-semibold text-dark-text">
                          Step {i + 1}: {step.title}
                        </h2>
                        <span className="text-xs text-primary bg-primary/5 px-2.5 py-1 rounded-full inline-block sm:ml-auto">
                          {step.detail}
                        </span>
                      </div>
                      <p className="text-small text-muted">{step.description}</p>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What You Need */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-h2 text-dark-text mb-8 text-center">What You Need</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto">
              {[
                { icon: Video, label: 'Device with camera & mic', desc: 'Phone, tablet, or laptop' },
                { icon: Video, label: 'Stable internet', desc: 'For smooth video calls' },
                { icon: CreditCard, label: 'Payment method', desc: 'Card, UPI, or wallet' },
                { icon: FileText, label: 'Health details', desc: 'Your symptoms & history' },
              ].map((item) => (
                <Card key={item.label} className="text-center">
                  <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center mx-auto mb-3">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-dark-text text-sm mb-1">{item.label}</h3>
                  <p className="text-xs text-muted">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Preview */}
        <section className="py-12 sm:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-h2 text-dark-text mb-4">Have More Questions?</h2>
            <p className="text-body text-muted mb-8">
              Check our FAQs for detailed answers about booking, payments, consultations, and more.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link href="/faqs" className="btn btn-secondary">
                View FAQs
              </Link>
              <Link href="/book" className="btn btn-primary">
                Book Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
