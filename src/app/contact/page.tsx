import Link from 'next/link'
import { Mail, Phone, MapPin, Clock, MessageCircle, Send } from 'lucide-react'
import PublicHeader from '@/components/layout/PublicHeader'
import PublicFooter from '@/components/layout/PublicFooter'
import { BotanicalBackground } from '@/components/botanical/BotanicalBackground'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-ivory">
      <PublicHeader />
      <main className="pt-[76px] lg:pt-[84px] pb-12">
        {/* Hero */}
        <BotanicalBackground intensity="section" className="border-b border-botanical-border/70">
          <section className="py-12 sm:py-16 lg:py-20">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-h1 text-primary-deep mb-4">Contact Us</h1>
              <p className="text-body text-muted max-w-2xl mx-auto">
                Have a question or need help booking? Reach out to us through any of the channels below.
              </p>
            </div>
          </section>
        </BotanicalBackground>

        <section className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Contact Info */}
              <div>
                <h2 className="text-h2 text-dark-text mb-6">Get in Touch</h2>
                <div className="space-y-4">
                  <Card className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-dark-text mb-1">Email</h3>
                      <a href="mailto:hello@srihari-demo.example" className="text-sm text-primary hover:underline">
                        hello@srihari-demo.example
                      </a>
                      <p className="text-xs text-muted mt-1">We respond within 24 hours</p>
                    </div>
                  </Card>

                  <Card className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-dark-text mb-1">Phone</h3>
                      <a href="tel:+919000000000" className="text-sm text-primary hover:underline">
                        +91 90000 00000
                      </a>
                      <p className="text-xs text-muted mt-1">Mon–Sat, 09:00–18:00 IST</p>
                    </div>
                  </Card>

                  <Card className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center shrink-0">
                      <MessageCircle className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-dark-text mb-1">WhatsApp</h3>
                      <a
                        href="https://wa.me/919000000000"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline"
                      >
                        Chat on WhatsApp
                      </a>
                      <p className="text-xs text-muted mt-1">Click-to-chat (demo number)</p>
                    </div>
                  </Card>

                  <Card className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-dark-text mb-1">Correspondence Address</h3>
                      <p className="text-sm text-dark-text">
                        MyScape MEA, Financial District, Hyderabad 500032
                      </p>
                      <p className="text-xs text-muted mt-1">Online-first practice; in-person visits disabled until clinic confirmed</p>
                    </div>
                  </Card>

                  <Card className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-sage rounded-xl flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-dark-text mb-1">Working Hours</h3>
                      <p className="text-sm text-dark-text">Monday – Saturday: 09:00 – 18:00 IST</p>
                      <p className="text-xs text-muted mt-1">Sundays and public holidays closed</p>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Contact Form */}
              <div>
                <h2 className="text-h2 text-dark-text mb-6">Send a Message</h2>
                <Card>
                  <form className="space-y-4">
                    <div>
                      <label className="label" htmlFor="name">Full Name</label>
                      <input id="name" type="text" className="input" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="label" htmlFor="email">Email</label>
                      <input id="email" type="email" className="input" placeholder="you@example.com" />
                    </div>
                    <div>
                      <label className="label" htmlFor="phone">Phone (optional)</label>
                      <input id="phone" type="tel" className="input" placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div>
                      <label className="label" htmlFor="subject">Subject</label>
                      <select id="subject" className="input">
                        <option value="">Select a subject</option>
                        <option>Booking Assistance</option>
                        <option>Technical Support</option>
                        <option>Medicine Delivery</option>
                        <option>General Inquiry</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="label" htmlFor="message">Message</label>
                      <textarea
                        id="message"
                        rows={5}
                        className="input resize-y"
                        placeholder="How can we help you?"
                      />
                    </div>
                    <p className="text-xs text-muted">
                      Please do not include sensitive medical details in this form. For medical concerns, please book a consultation.
                    </p>
                    <Button type="submit" className="w-full">
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                  </form>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Notice */}
        <section className="py-8 bg-red-50 border-y border-red-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm text-red-800">
              <strong>Emergency:</strong> For medical emergencies, please call <strong>108</strong> or visit your 
              nearest hospital immediately. This platform is for non-emergency consultations only.
            </p>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  )
}
