import Link from 'next/link'
import { Video, Headphones, MapPin, Clock, ArrowRight, Info } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { ServiceCard, type Service } from '@/components/ui/ServiceCard'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const SERVICES: Service[] = [
  {
    id: 'video-initial',
    title: 'Initial Video Consultation',
    description: 'Comprehensive 30-minute first consultation. Detailed case history taking, symptom analysis, constitutional evaluation, and personalized homeopathic treatment plan. Ideal for new patients.',
    mode: 'video',
    duration: 30,
    price: 500,
    eligible: true,
    disclaimer: 'Recommended for first-time patients seeking complete evaluation',
  },
  {
    id: 'video-followup',
    title: 'Video Follow-up Consultation',
    description: '15-minute follow-up session to monitor treatment progress, assess response, adjust remedies, and address any new symptoms or concerns that have arisen.',
    mode: 'video',
    duration: 15,
    price: 300,
    eligible: true,
    disclaimer: 'For patients with ongoing treatment plans',
  },
  {
    id: 'audio',
    title: 'Audio Consultation',
    description: '20-minute audio-only consultation. Suitable for quick follow-ups, medication queries, or when video connectivity is not available. Same quality of care.',
    mode: 'audio',
    duration: 20,
    price: 350,
    eligible: true,
    disclaimer: 'Good for follow-ups and quick queries when video is not feasible',
  },
  {
    id: 'in-person',
    title: 'In-Person Consultation',
    description: 'Face-to-face consultation at the correspondence address. Currently unavailable until a confirmed clinic location is established.',
    mode: 'in-person',
    duration: 30,
    price: 500,
    eligible: false,
    disclaimer: 'Coming soon — clinic location to be confirmed',
  },
]

const WHAT_TO_EXPECT = [
  'Detailed discussion of your chief complaints and health history',
  'Questions about lifestyle, diet, sleep, and emotional well-being',
  'Individualized remedy selection based on your unique presentation',
  'Clear explanation of the treatment plan and expected timeline',
  'Written prescription with dosage instructions',
  'Guidance on follow-up and monitoring',
]

const PREPARATION = [
  'Be ready 5–10 minutes before your scheduled time',
  'Have a stable internet connection for video calls',
  'Prepare a list of your current symptoms and concerns',
  'Note any medications you are currently taking',
  'Find a quiet, private space for the consultation',
  'Have a pen and paper ready to note down instructions',
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PublicHeader />
      <main className="pt-16 lg:pt-20 pb-12">
        {/* Hero */}
        <section className="bg-gradient-to-br from-sage/30 to-ivory py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-h1 text-dark-text mb-4">Our Services</h1>
            <p className="text-body text-muted max-w-2xl mx-auto">
              Choose from a range of consultation modes designed to fit your needs. 
              All consultations are conducted securely online with the same quality of care.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              {SERVICES.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-h2 text-dark-text mb-2 text-center">What to Expect</h2>
            <p className="text-body text-muted text-center mb-10 max-w-2xl mx-auto">
              Every consultation is thorough, personalized, and focused on your well-being.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
              {WHAT_TO_EXPECT.map((item, i) => (
                <Card key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-sage rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-primary">{i + 1}</span>
                  </div>
                  <p className="text-small text-dark-text">{item}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Preparation */}
        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-h2 text-dark-text mb-6 text-center">How to Prepare</h2>
              <div className="card">
                <div className="flex items-start gap-3 mb-4">
                  <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-small text-muted">
                    Being well-prepared helps make the most of your consultation time.
                  </p>
                </div>
                <ul className="space-y-3">
                  {PREPARATION.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                      <span className="text-small text-dark-text">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="py-8 bg-amber-50 border-y border-amber-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm text-amber-800">
              <strong>Important:</strong> Homeopathy is a complementary approach. These services do not replace 
              emergency medical care or evidence-based treatment for serious conditions. For emergencies, 
              please call 108 or visit your nearest hospital.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 sm:py-16 bg-primary">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-h2 text-primary-foreground mb-4">Ready to Book?</h2>
            <p className="text-body text-primary-foreground/80 mb-8">
              Select a service and schedule your consultation today.
            </p>
            <Link href="/book" className="btn bg-primary-foreground text-primary hover:bg-white text-base">
              Book Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
