import Link from 'next/link'
import {
  Video,
  Headphones,
  Clock,
  Calendar,
  ArrowRight,
  Leaf,
  Monitor,
  HeartHandshake,
  CalendarCheck,
  Wind,
  Sparkles,
  Activity,
  ShieldCheck,
  Bone,
  FileText,
  CheckCircle2,
  PlayCircle,
} from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { ServiceCard } from '@/components/ui/ServiceCard'
import { FAQAccordion, type FAQ } from '@/components/ui/FAQAccordion'

const SERVICES = [
  {
    id: 'video',
    title: 'Video Consultation',
    description: 'Face-to-face constitutional case-taking via a secure online video room.',
    duration: 30,
    price: 500,
    featured: true,
    href: '/book?mode=video',
    icon: <Video className="w-6 h-6" />,
  },
  {
    id: 'audio',
    title: 'Audio Consultation',
    description: 'Focused voice consultation ideal for quick check-ins and symptom updates.',
    duration: 20,
    price: 350,
    featured: false,
    href: '/book?mode=audio',
    icon: <Headphones className="w-6 h-6" />,
  },
  {
    id: 'followup',
    title: 'Follow-up Visit',
    description: 'Review your progress and refine your personalized wellness plan.',
    duration: 15,
    price: 300,
    featured: false,
    href: '/book?mode=followup',
    icon: <Clock className="w-6 h-6" />,
  },
]

const WELLNESS_AREAS = [
  { icon: Wind, label: 'Respiratory Care' },
  { icon: Sparkles, label: 'Digestive Health' },
  { icon: Activity, label: 'Pain Management' },
  { icon: ShieldCheck, label: 'Skin & Allergy Care' },
  { icon: Bone, label: 'Joint & Muscle Support' },
]

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Book Your Slot',
    description: 'Choose Video, Audio, or Follow-up consultation and pick a convenient time.',
    icon: CalendarCheck,
  },
  {
    step: '02',
    title: 'Confirm Arrangement',
    description: 'Review your consultation details and confirm via Cash or instant test bypass.',
    icon: CheckCircle2,
  },
  {
    step: '03',
    title: 'Consult Online',
    description: 'Join your private Jitsi video room from home for an unhurried case review.',
    icon: Video,
  },
  {
    step: '04',
    title: 'Follow-up & Records',
    description: 'Access your prescriptions, appointments, and wellness guidance in your portal.',
    icon: FileText,
  },
]

const PREVIEW_ARTICLES = [
  {
    title: "Understanding Homeopathy: A Beginner's Guide",
    category: 'Education',
    readTime: '5 min read',
    date: 'Dec 2026',
  },
  {
    title: 'Preparing for Your First Online Consultation',
    category: 'Guides',
    readTime: '4 min read',
    date: 'Nov 2026',
  },
  {
    title: 'Daily Habits That Support Constitutional Wellness',
    category: 'Wellness',
    readTime: '5 min read',
    date: 'Nov 2026',
  },
]

const PREVIEW_FAQS: FAQ[] = [
  {
    id: 'home-1',
    category: 'booking',
    question: 'How do online homeopathic consultations work?',
    answer:
      'Choose a consultation mode, select your preferred date and time, share your health concerns, and join the secure video room at your scheduled slot.',
  },
  {
    id: 'home-2',
    category: 'consultation',
    question: 'What is the difference between Video and Audio consultations?',
    answer:
      'Video consultations (30 min) are recommended for first-time visits so the doctor can observe clinical details. Audio consultations (20 min) work well for brief updates.',
  },
  {
    id: 'home-3',
    category: 'privacy',
    question: 'Are video consultations recorded or shared?',
    answer:
      'No. Video consultations are never recorded, and your personal health details are kept strictly confidential.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ivory flex flex-col">
      <PublicHeader />

      <main className="flex-1 pt-[76px] lg:pt-[84px]">
        {/* Hero Section */}
        <BotanicalBackground intensity="hero" className="border-b border-botanical-border/70">
          <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-champagne/75 border border-champagne text-primary-deep text-xs sm:text-sm font-semibold">
                  <Leaf className="w-3.5 h-3.5 text-primary" />
                  <span>Holistic &bull; Safe &bull; Personalized</span>
                </div>

                <h1 className="text-hero text-primary-deep">
                  Thoughtful care,{' '}
                  <span className="italic text-primary theme-hero-accent">naturally.</span>
                </h1>

                <p className="text-body md:text-lg text-muted max-w-xl">
                  Online homeopathic consultations, made simple. Connect with Dr. Srihari from the comfort of home for unhurried, individualized wellness care.
                </p>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-1">
                  {[
                    { icon: Leaf, label: 'Individualized Treatment' },
                    { icon: Monitor, label: 'Online Consultations' },
                    { icon: HeartHandshake, label: 'Holistic Wellness' },
                    { icon: CalendarCheck, label: 'Easy Booking' },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 bg-white/75 border border-botanical-border rounded-2xl px-3.5 py-2.5 shadow-sm"
                    >
                      <span className="w-8 h-8 rounded-xl bg-sage flex items-center justify-center text-primary shrink-0">
                        <item.icon className="w-4 h-4" />
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-primary-deep leading-tight">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                  <Link href="/book" className="btn btn-primary group">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Consultation
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link href="/how-it-works" className="btn btn-secondary">
                    <PlayCircle className="w-4 h-4 mr-2" />
                    How It Works
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative mx-auto max-w-xl lg:max-w-none flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 rounded-full blur-2xl opacity-70"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(242,223,195,0.65) 0%, rgba(199,217,181,0.35) 55%, transparent 78%)',
                    }}
                  />
                  <img
                    src="/images/hero-remedies.jpg"
                    alt="Amber homeopathic remedy bottles, sugar globules, mortar and pestle with chamomile flowers and fresh leaves"
                    className="relative w-full h-[260px] sm:h-[360px] lg:h-[460px] object-cover"
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(closest-side at 50% 50%, #000 46%, rgba(0,0,0,0.6) 74%, transparent 100%)',
                      maskImage:
                        'radial-gradient(closest-side at 50% 50%, #000 46%, rgba(0,0,0,0.6) 74%, transparent 100%)',
                    }}
                  />
                </div>
              </div>
            </div>
          </section>
        </BotanicalBackground>

        {/* Consultation Services Section */}
        <section className="py-16 lg:py-20 bg-ivory">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-body font-bold text-xs uppercase tracking-[2px] text-olive-sage mb-2">
                  Our Consultation Services
                </p>
                <h2 className="text-h2 text-primary-deep">Consult from anywhere</h2>
              </div>
              <p className="text-body text-muted max-w-md">
                Choose a consultation mode that suits your schedule. Transparent fees with calm, unhurried guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <ServiceCard
                  key={service.id}
                  variant={service.id}
                  title={service.title}
                  description={service.description}
                  duration={service.duration}
                  price={service.price}
                  icon={service.icon}
                  href={service.href}
                  featured={service.featured}
                />
              ))}
            </div>
          </div>
        </section>

        {/* The Homeopathic Way to Wellness */}
        <BotanicalBackground intensity="section" className="border-y border-botanical-border/70">
          <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-h2 text-primary-deep mb-3">
                The Homeopathic Way to <span className="italic theme-wellness-accent">Wellness</span>
              </h2>
              <p className="text-body text-muted">
                A gentle, individualized, and holistic approach to support your body&rsquo;s natural balance and long-term well-being.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
              {WELLNESS_AREAS.map((area, index) => (
                <div
                  key={area.label}
                  data-wellness-index={index}
                  className="card-interactive text-center flex flex-col items-center justify-center py-6 px-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-sage flex items-center justify-center text-primary mb-3">
                    <area.icon className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-semibold text-primary-deep">{area.label}</p>
                </div>
              ))}
            </div>
          </section>
        </BotanicalBackground>

        {/* Doctor Introduction */}
        <section className="theme-doctor-section py-16 lg:py-20 bg-cream/60">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="card p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <p className="font-body font-bold text-xs uppercase tracking-[2px] text-olive-sage">
                  Meet Your Practitioner
                </p>
                <h2 className="text-h2 text-primary-deep">Dr. Srihari</h2>
                <p className="text-sm font-semibold text-primary">
                  BHMS (Demo Profile) &bull; Classical &amp; Constitutional Homeopathy
                </p>
                <p className="text-body text-muted max-w-2xl">
                  Dedicated to attentive, unhurried case-taking that considers your physical symptoms, daily routines, and overall well-being. Online consultations are structured to make thoughtful homeopathic care accessible wherever you are.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {['Constitutional Care', 'Allergies & Skin', 'Digestive Balance', 'Migraine Support'].map((tag) => (
                    <span key={tag} className="pill pill-info">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-3">
                  <Link href="/about" className="btn btn-secondary group">
                    About Doctor
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
              <div className="theme-doctor-overview lg:col-span-4 bg-sage/55 rounded-[20px] border border-botanical-border p-6 space-y-3">
                <p className="text-xs font-bold uppercase tracking-[1.5px] text-primary">
                  Practice Overview
                </p>
                <div className="space-y-2.5 text-sm text-primary-deep">
                  <p className="flex justify-between border-b border-botanical-border pb-2">
                    <span className="text-muted">Consultation Mode</span>
                    <span className="font-semibold">Online-First</span>
                  </p>
                  <p className="flex justify-between border-b border-botanical-border pb-2">
                    <span className="text-muted">Hours (IST)</span>
                    <span className="font-semibold">Mon&ndash;Sat, 9 AM&ndash;6 PM</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-muted">Languages</span>
                    <span className="font-semibold">English, Telugu, Hindi</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Preview */}
        <section className="py-16 lg:py-20 bg-ivory">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="font-body font-bold text-xs uppercase tracking-[2px] text-olive-sage mb-2">
                Simple Patient Journey
              </p>
              <h2 className="text-h2 text-primary-deep">How It Works</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {HOW_IT_WORKS_STEPS.map((item, index) => (
                <div key={item.step} data-step-index={index} className="card-interactive relative">
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-12 h-12 rounded-2xl bg-sage flex items-center justify-center text-primary">
                      <item.icon className="w-6 h-6" />
                    </span>
                    <span className="font-brand text-3xl font-bold text-fresh-sage">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-h3 text-primary-deep mb-2">{item.title}</h3>
                  <p className="text-small text-muted">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Health Articles Preview */}
        <section className="theme-articles-section py-16 lg:py-20 bg-cream/60 border-t border-botanical-border/70">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-body font-bold text-xs uppercase tracking-[2px] text-olive-sage mb-2">
                  Wellness Journal
                </p>
                <h2 className="text-h2 text-primary-deep">Health Articles</h2>
              </div>
              <Link href="/articles" className="btn btn-secondary">
                Explore All Articles
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {PREVIEW_ARTICLES.map((article) => (
                <Link key={article.title} href="/articles" className="card-interactive flex flex-col">
                  <span className="pill pill-success w-fit mb-3">{article.category}</span>
                  <h3 className="text-h3 text-primary-deep mb-3 flex-1">{article.title}</h3>
                  <div className="flex items-center justify-between text-xs text-muted pt-4 border-t border-botanical-border">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Preview */}
        <BotanicalBackground intensity="calm" className="border-t border-botanical-border/70">
          <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="text-center mb-10">
              <h2 className="text-h2 text-primary-deep mb-2">Common Questions</h2>
              <p className="text-body text-muted">
                Quick answers about online consultations, privacy, and booking.
              </p>
            </div>

            <FAQAccordion faqs={PREVIEW_FAQS} />

            <div className="text-center mt-8">
              <Link href="/faqs" className="btn btn-secondary">
                View All FAQs
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </section>
        </BotanicalBackground>
      </main>

      <PublicFooter />
    </div>
  )
}
