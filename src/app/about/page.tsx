import Link from 'next/link'
import { Calendar, Award, BookOpen, Clock, Globe, CheckCircle } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const QUALIFICATIONS = [
  { degree: 'BHMS', institution: 'Bachelor of Homeopathic Medicine & Surgery', year: 'Graduated' },
  { degree: 'Registration', institution: 'Homeopathy Council (DEMO-HOM-0001)', year: 'Active' },
]

const AREAS_OF_PRACTICE = [
  'Cancer Palliation Support',
  'Sinusitis & Respiratory Conditions',
  'Migraine & Headaches',
  'Gastrointestinal Issues',
  'Arthritis & Joint Pain',
  'Spondylitis',
  'Skin Conditions',
]

const PHILOSOPHY_POINTS = [
  'Individualized treatment based on your unique symptom profile',
  'Focus on treating the root cause, not just symptoms',
  'Minimal, gentle remedies with minimal side effects',
  'Holistic approach addressing physical, mental, and emotional well-being',
  'Continuous monitoring and treatment adjustment',
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PublicHeader />
      <main className="pt-[76px] lg:pt-[84px] pb-12">
        {/* Hero */}
        <BotanicalBackground intensity="hero" className="border-b border-botanical-border/70">
          <section className="py-12 sm:py-16 lg:py-20">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-champagne/80 rounded-full text-sm text-primary-deep font-semibold mb-4">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Demo Practitioner Profile
                  </div>
                  <h1 className="text-h1 text-primary-deep mb-4">About Dr. S. Hari Rao</h1>
                  <p className="text-body text-muted mb-6">
                    A dedicated homeopathic practitioner committed to providing compassionate,
                    personalized healthcare through the principles of classical homeopathy.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link href="/book" className="btn btn-primary">
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Consultation
                    </Link>
                    <Link href="/services" className="btn btn-secondary">
                      View Services
                    </Link>
                  </div>
                </div>
                <div className="flex justify-center lg:justify-end">
                  <div className="w-full max-w-md rounded-[24px] overflow-hidden border border-botanical-border bg-white shadow-card">
                    <img
                      src="/images/hero-remedies.jpg"
                      alt="Homeopathic remedies and botanical care"
                      className="w-full h-56 object-cover"
                    />
                    <div className="p-5 flex items-center justify-between">
                      <div>
                        <p className="font-heading text-xl text-primary-deep">Dr. S. Hari Rao</p>
                        <p className="text-xs text-muted">BHMS &bull; Classical Homeopathy</p>
                      </div>
                      <span className="pill pill-success">Online-First</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </BotanicalBackground>

        {/* Qualifications */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-h2 text-dark-text mb-8 text-center">Qualifications & Registration</h2>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 max-w-3xl mx-auto">
              {QUALIFICATIONS.map((q) => (
                <Card key={q.degree} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-dark-text">{q.degree}</p>
                    <p className="text-sm text-muted">{q.institution}</p>
                    <p className="text-xs text-primary font-medium mt-0.5">{q.year}</p>
                  </div>
                </Card>
              ))}
            </div>
            <p className="text-xs text-muted text-center mt-4 max-w-2xl mx-auto">
              * Credentials shown are DEMO data for development purposes only. Production release requires verified doctor identity and licensing.
            </p>
          </div>
        </section>

        {/* Practice Philosophy */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              <div>
                <h2 className="text-h2 text-dark-text mb-4">Practice Philosophy</h2>
                <p className="text-body text-muted mb-6">
                  Dr. Hari Rao follows the classical principles of homeopathy, focusing on 
                  individualized treatment that addresses the whole person — physical, mental, 
                  and emotional. Each patient receives a unique treatment plan based on their 
                  complete symptom profile.
                </p>
                <ul className="space-y-3">
                  {PHILOSOPHY_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-small text-dark-text">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-h2 text-dark-text mb-4">Areas of Practice</h2>
                <p className="text-body text-muted mb-6">
                  While homeopathy treats the individual rather than the disease, Dr. Hari Rao 
                  has particular experience in the following areas:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {AREAS_OF_PRACTICE.map((area) => (
                    <div key={area} className="flex items-center gap-2 px-4 py-3 bg-sage/30 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      <span className="text-sm text-dark-text">{area}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted mt-4">
                  These are areas of enquiry and experience, not guaranteed treatment outcomes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Practice Details */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-h2 text-dark-text mb-8 text-center">Practice Details</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <Card className="text-center">
                <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-dark-text mb-1">Working Hours</h3>
                <p className="text-sm text-muted">Mon–Sat, 09:00–18:00 IST</p>
              </Card>
              <Card className="text-center">
                <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-dark-text mb-1">Consultation Mode</h3>
                <p className="text-sm text-muted">Online-first (Video & Audio)</p>
              </Card>
              <Card className="text-center">
                <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-dark-text mb-1">Languages</h3>
                <p className="text-sm text-muted">English (Telugu coming soon)</p>
              </Card>
              <Card className="text-center">
                <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-dark-text mb-1">Consultations/Month</h3>
                <p className="text-sm text-muted">100–300 patients</p>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 sm:py-16 bg-primary">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-h2 text-primary-foreground mb-4">Start Your Consultation</h2>
            <p className="text-body text-primary-foreground/80 mb-8">
              Book an appointment with Dr. S. Hari Rao and experience personalized homeopathic care.
            </p>
            <Link href="/book" className="btn bg-primary-foreground text-primary hover:bg-white text-base">
              <Calendar className="w-5 h-5 mr-2" />
              Book Now
            </Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
