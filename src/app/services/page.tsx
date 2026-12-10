import Link from 'next/link'
import { Video, Headphones, MapPin, Clock, ArrowRight, Info } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { Card } from '@/components/ui/Card'

const SERVICES = [
  {
    id: 'video-initial',
    title: 'Initial Video Consultation',
    description:
      'Comprehensive 30-minute first consultation with detailed case history, symptom analysis, and an individualized homeopathic plan.',
    duration: 30,
    price: 500,
    featured: true,
    eligible: true,
    href: '/book?mode=video',
    icon: <Video className="w-6 h-6" />,
  },
  {
    id: 'video-followup',
    title: 'Follow-up Visit',
    description:
      '15-minute follow-up session to monitor progress, assess response, and adjust your wellness plan.',
    duration: 15,
    price: 300,
    featured: false,
    eligible: true,
    href: '/book?mode=followup',
    icon: <Clock className="w-6 h-6" />,
  },
  {
    id: 'audio',
    title: 'Audio Consultation',
    description:
      '20-minute voice consultation suitable for quick follow-ups, medication queries, or low-bandwidth connections.',
    duration: 20,
    price: 350,
    featured: false,
    eligible: true,
    href: '/book?mode=audio',
    icon: <Headphones className="w-6 h-6" />,
  },
  {
    id: 'in-person',
    title: 'In-Person Clinic Visit',
    description:
      'In-clinic consultations are temporarily unavailable while the physical clinic location is being finalized.',
    duration: 30,
    price: 500,
    featured: false,
    eligible: false,
    href: '/book',
    icon: <MapPin className="w-6 h-6" />,
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />
      <main className="flex-1 pt-[76px] lg:pt-[84px] pb-12">
        <BotanicalBackground intensity="section" className="border-b border-botanical-border/70">
          <section className="py-12 sm:py-16 lg:py-20">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <p className="font-body font-bold text-xs uppercase tracking-[2px] text-olive-sage mb-2">
                Our Consultation Services
              </p>
              <h1 className="text-h1 text-primary-deep mb-4">Consult from anywhere</h1>
              <p className="text-body text-muted max-w-2xl mx-auto">
                Choose a consultation mode tailored to your needs. Transparent fees with attentive, individualized care.
              </p>
            </div>
          </section>
        </BotanicalBackground>

        <section className="py-12 sm:py-16">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((service) => (
                <ServiceCard
                  key={service.id}
                  title={service.title}
                  description={service.description}
                  duration={service.duration}
                  price={service.price}
                  icon={service.icon}
                  href={service.href}
                  featured={service.featured}
                  eligible={service.eligible}
                />
              ))}
            </div>

            <Card className="mt-10 bg-sage/35 flex items-start gap-3">
              <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-small text-primary-deep">
                All consultations are conducted online-first via secure video or audio rooms. Free rescheduling is available up to 12 hours before your scheduled time.
              </p>
            </Card>
          </div>
        </section>

        <section className="py-12 bg-primary-dark text-ivory">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-h2 text-ivory mb-3">Ready to Begin?</h2>
            <p className="text-body text-ivory/80 mb-6">
              Schedule your consultation with Dr. S. Hari Rao today.
            </p>
            <Link href="/book" className="btn bg-ivory text-primary-deep hover:bg-champagne">
              Book Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
