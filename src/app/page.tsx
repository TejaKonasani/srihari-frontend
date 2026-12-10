import Link from 'next/link'
import { Calendar, Video, Headphones, Clock, Shield, Heart, ArrowRight, CheckCircle } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { FAQAccordion, type FAQ } from '@/components/ui/FAQAccordion'
import { ServiceCard, type Service } from '@/components/ui/ServiceCard'

const SERVICES: Service[] = [
  {
    id: 'video-initial',
    title: 'Initial Video Consultation',
    description: 'Comprehensive 30-minute first consultation. Detailed case history, symptom analysis, and personalized homeopathic treatment plan.',
    mode: 'video',
    duration: 30,
    price: 500,
    eligible: true,
    disclaimer: 'Suitable for new patients seeking initial evaluation',
  },
  {
    id: 'video-followup',
    title: 'Video Follow-up',
    description: '15-minute follow-up session to monitor progress, adjust treatment, and address new concerns.',
    mode: 'video',
    duration: 15,
    price: 300,
    eligible: true,
    disclaimer: 'For existing patients with ongoing treatment',
  },
  {
    id: 'audio',
    title: 'Audio Consultation',
    description: '20-minute audio-only consultation for quick follow-ups or when video is not feasible.',
    mode: 'audio',
    duration: 20,
    price: 350,
    eligible: true,
    disclaimer: 'Good for follow-ups and quick queries',
  },
]

const FAQS: FAQ[] = [
  {
    id: 'f1',
    category: 'booking',
    question: 'How do I book a consultation?',
    answer: 'Simply click "Book Consultation" on any page, create an account, choose your preferred time slot, and complete payment. You will receive a confirmation with video call details.',
  },
  {
    id: 'f2',
    category: 'booking',
    question: 'Can I consult from outside Hyderabad?',
    answer: 'Yes! Our consultations are online-first, so you can connect from anywhere in India. We currently serve patients across the country via video and audio consultations.',
  },
  {
    id: 'f3',
    category: 'consultation',
    question: 'How do I join a video visit?',
    answer: '15 minutes before your appointment, you will receive a link to join the secure video room. Simply click the link, allow camera and microphone access, and you will be in the waiting room until the doctor joins.',
  },
  {
    id: 'f4',
    category: 'consultation',
    question: 'What if the video call fails?',
    answer: 'If you experience technical issues, you can switch to audio mode or reschedule. Our support team is available to help. The consultation will not be charged if it cannot proceed due to technical issues.',
  },
  {
    id: 'f5',
    category: 'payment',
    question: 'When will I receive a prescription?',
    answer: 'After the consultation, the doctor will prepare your prescription. You will receive it in your dashboard within 24 hours as a downloadable PDF. You can also request medicine delivery directly from the platform.',
  },
  {
    id: 'f6',
    category: 'payment',
    question: 'Can I cancel my appointment?',
    answer: 'Yes, you can cancel up to 12 hours before your appointment for a full refund. Cancellations within 12 hours may not be eligible for a refund. Please review our cancellation policy for details.',
  },
  {
    id: 'f7',
    category: 'payment',
    question: 'Are payments secure?',
    answer: 'Yes, all payments are processed through Razorpay, a PCI-DSS compliant payment gateway. We never store your card details on our servers.',
  },
  {
    id: 'f8',
    category: 'privacy',
    question: 'How is my health information protected?',
    answer: 'Your health data is encrypted and stored securely. We follow strict privacy policies and only authorized medical staff can access your records. Your data is never shared with third parties without consent.',
  },
  {
    id: 'f9',
    category: 'delivery',
    question: 'Is medicine delivery available?',
    answer: 'Yes, we offer medicine delivery within Hyderabad. After your consultation, you can request medicines through the platform. Delivery typically takes 2-5 business days with a shipping fee of ₹60.',
  },
  {
    id: 'f10',
    category: 'followup',
    question: 'How do follow-up appointments work?',
    answer: 'After your initial consultation, you can schedule follow-ups directly from your dashboard. Follow-ups are shorter (15 minutes) and focus on monitoring your progress and adjusting treatment as needed.',
  },
]

const STEPS = [
  {
    number: '1',
    title: 'Create Account',
    description: 'Sign up with your email and mobile number. Complete your health profile in just a few minutes.',
  },
  {
    number: '2',
    title: 'Choose a Slot',
    description: 'Browse the doctor\'s available time slots and pick a convenient date and time for your consultation.',
  },
  {
    number: '3',
    title: 'Pay Securely',
    description: 'Complete payment through our secure Razorpay gateway. Payment is required before confirmation.',
  },
  {
    number: '4',
    title: 'Join Video Visit',
    description: 'At your appointment time, join the secure video room. The doctor will see you promptly.',
  },
  {
    number: '5',
    title: 'Receive Prescription',
    description: 'After the consultation, receive your prescription and treatment plan in your dashboard.',
  },
]

const REASONS = [
  { icon: Shield, title: 'Verified Credentials', description: 'Qualified homeopathic practitioner with proper registration' },
  { icon: Video, title: 'Online-First', description: 'Consult from the comfort of your home, anywhere in India' },
  { icon: Clock, title: 'Flexible Scheduling', description: 'Choose from available slots, Mon–Sat 9 AM to 6 PM IST' },
  { icon: Heart, title: 'Personalized Care', description: 'Individual treatment plans based on your unique symptoms' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PublicHeader />

      <main className="pt-16 lg:pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sage/30 via-ivory to-ivory" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left column - Content */}
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-sage/50 rounded-full text-sm text-primary font-medium mb-6">
                  <CheckCircle className="w-4 h-4" />
                  Verified Homeopathic Practitioner
                </div>
                <h1 className="text-h1 text-dark-text mb-4 sm:mb-6">
                  Holistic Homeopathic Care, <span className="text-primary">Online</span>
                </h1>
                <p className="text-body text-muted mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0">
                  Personalized homeopathic treatment from the comfort of your home. 
                  Book a video consultation with Dr. S. Hari Rao and start your journey to holistic wellness.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                  <Link href="/book" className="btn btn-primary text-base">
                    <Video className="w-5 h-5 mr-2" />
                    Book Video Consultation
                  </Link>
                  <Link href="/services" className="btn btn-secondary text-base">
                    Explore Services
                  </Link>
                </div>
              </div>

              {/* Right column - Doctor image placeholder */}
              <div className="relative flex justify-center lg:justify-end">
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                  <div className="absolute inset-0 bg-sage/40 rounded-full" />
                  <div className="absolute inset-4 bg-gradient-to-br from-sage to-accent rounded-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                        <span className="text-3xl sm:text-4xl font-heading font-bold text-primary">SH</span>
                      </div>
                      <p className="font-heading font-semibold text-dark-text text-sm sm:text-base">Dr. S. Hari Rao</p>
                      <p className="text-xs text-muted">BHMS</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Strip */}
        <section className="bg-white border-y border-sage">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-wrap justify-center gap-6 sm:gap-10 text-sm text-muted">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> BHMS Qualified</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> Online-First Practice</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> Secure Video Consultations</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-primary" /> Pan-India Service</span>
            </div>
          </div>
        </section>

        {/* Consultation Modes */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-h2 text-center text-dark-text mb-2">Consultation Modes</h2>
            <p className="text-body text-muted text-center mb-10 max-w-2xl mx-auto">
              Choose the mode that works best for you. All consultations are conducted securely online.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="card text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-sage rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Video className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                </div>
                <h3 className="text-h3 font-heading font-semibold mb-2">Video Consultation</h3>
                <p className="text-small text-muted mb-3">Face-to-face consultation via secure video call</p>
                <p className="text-primary font-semibold">₹500 / 30 min</p>
              </div>
              <div className="card text-center hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-sage rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Headphones className="w-7 h-7 sm:w-8 sm:h-8 text-primary" />
                </div>
                <h3 className="text-h3 font-heading font-semibold mb-2">Audio Consultation</h3>
                <p className="text-small text-muted mb-3">Quick audio-only consultation for follow-ups</p>
                <p className="text-primary font-semibold">₹350 / 20 min</p>
              </div>
              <div className="card text-center hover:shadow-lg transition-shadow sm:col-span-2 lg:col-span-1">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-sage/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-7 h-7 sm:w-8 sm:h-8 text-muted" />
                </div>
                <h3 className="text-h3 font-heading font-semibold mb-2">Follow-up Visit</h3>
                <p className="text-small text-muted mb-3">Monitor progress and adjust treatment plan</p>
                <p className="text-primary font-semibold">₹300 / 15 min</p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-h2 text-center text-dark-text mb-2">How It Works</h2>
            <p className="text-body text-muted text-center mb-12 max-w-2xl mx-auto">
              Getting homeopathic care has never been easier. Follow these simple steps.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
              {STEPS.map((step, i) => (
                <div key={step.number} className="relative">
                  {i < STEPS.length - 1 && (
                    <div className="hidden lg:block absolute top-6 left-1/2 w-full h-0.5 bg-sage -z-10" />
                  )}
                  <div className="text-center">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 text-lg sm:text-xl font-heading font-bold">
                      {step.number}
                    </div>
                    <h3 className="text-sm sm:text-base font-heading font-semibold text-dark-text mb-1.5 sm:mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed px-1">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/book" className="btn btn-primary">
                Start Booking
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-h2 text-center text-dark-text mb-2">Our Services</h2>
            <p className="text-body text-muted text-center mb-10 max-w-2xl mx-auto">
              Comprehensive homeopathic care tailored to your needs.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {SERVICES.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/services" className="btn btn-tertiary">
                View All Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </section>

        {/* About Doctor Preview */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <h2 className="text-h2 text-dark-text mb-4">About Dr. S. Hari Rao</h2>
                <p className="text-body text-muted mb-4">
                  A qualified homeopathic practitioner dedicated to providing personalized, 
                  holistic healthcare. With a focus on understanding the root cause of ailments, 
                  Dr. Hari Rao creates individualized treatment plans for each patient.
                </p>
                <p className="text-body text-muted mb-6">
                  Areas of practice include cancer palliation support, sinusitis, migraine, 
                  gastrointestinal issues, arthritis, spondylitis, and skin conditions.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {['Cancer Palliation', 'Sinusitis', 'Migraine', 'GI Issues', 'Arthritis', 'Skin Conditions'].map((spec) => (
                    <span key={spec} className="px-3 py-1.5 bg-sage/50 text-primary text-sm rounded-full">
                      {spec}
                    </span>
                  ))}
                </div>
                <Link href="/about" className="btn btn-secondary">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
              <div className="relative flex justify-center">
                <div className="w-64 h-64 sm:w-80 sm:h-80 bg-sage/30 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-4xl sm:text-5xl font-heading font-bold text-primary">SH</span>
                    </div>
                    <p className="font-heading font-semibold text-dark-text">Dr. S. Hari Rao</p>
                    <p className="text-sm text-muted">BHMS</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-h2 text-center text-dark-text mb-2">Why Choose Us</h2>
            <p className="text-body text-muted text-center mb-10 max-w-2xl mx-auto">
              Experience homeopathic care designed around your needs.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {REASONS.map((reason) => (
                <div key={reason.title} className="card text-center">
                  <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center mx-auto mb-3">
                    <reason.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-h3 font-heading font-semibold mb-2">{reason.title}</h3>
                  <p className="text-small text-muted">{reason.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-h2 text-center text-dark-text mb-2">Frequently Asked Questions</h2>
            <p className="text-body text-muted text-center mb-10">
              Find answers to common questions about our services.
            </p>
            <FAQAccordion faqs={FAQS} />
            <div className="text-center mt-8">
              <Link href="/faqs" className="btn btn-tertiary">
                View All FAQs
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 sm:py-16 lg:py-20 bg-primary">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-h2 text-primary-foreground mb-4">Ready to Start Your Wellness Journey?</h2>
            <p className="text-body text-primary-foreground/80 mb-8">
              Book your consultation today and take the first step towards holistic health.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Link href="/book" className="btn bg-primary-foreground text-primary hover:bg-white text-base">
                <Calendar className="w-5 h-5 mr-2" />
                Book Now
              </Link>
              <Link href="/contact" className="btn border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 text-base">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />

      {/* Mobile sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-sage p-3 sm:hidden safe-bottom">
        <Link href="/book" className="btn btn-primary w-full">
          <Calendar className="w-4 h-4 mr-2" />
          Book Consultation
        </Link>
      </div>
    </div>
  )
}
