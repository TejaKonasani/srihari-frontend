import Link from 'next/link'
import { Calendar, Mail, Phone, MapPin, Heart } from 'lucide-react'

const FOOTER_LINKS = {
  services: [
    { href: '/services', label: 'Video Consultation' },
    { href: '/services', label: 'Audio Consultation' },
    { href: '/services', label: 'Follow-up Visits' },
    { href: '/services', label: 'Medicine Delivery' },
  ],
  resources: [
    { href: '/articles', label: 'Health Articles' },
    { href: '/faqs', label: 'FAQs' },
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/contact', label: 'Contact Us' },
  ],
  legal: [
    { href: '/policies/privacy', label: 'Privacy Policy' },
    { href: '/policies/terms', label: 'Terms of Service' },
    { href: '/policies/cancellation', label: 'Cancellation Policy' },
    { href: '/policies/consent', label: 'Consent' },
  ],
}

export default function PublicFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Emergency disclaimer bar */}
      <div className="bg-dark-text/30 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs sm:text-sm text-center">
          <span className="font-medium">Emergency:</span> For medical emergencies, please call 108 or visit your nearest hospital. This platform is for non-emergency consultations only.
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                <span className="font-heading font-bold text-lg">S</span>
              </div>
              <div>
                <p className="font-heading font-bold text-base">Srihari Homeopathy</p>
                <p className="text-xs text-primary-foreground/70">Dr. S. Hari Rao • BHMS</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Premium homeopathic care with online consultations. Personalized treatment for holistic wellness.
            </p>
            <div className="space-y-2 text-sm">
              <a href="mailto:hello@srihari-demo.example" className="flex items-center gap-2 hover:underline">
                <Mail className="w-4 h-4" />
                hello@srihari-demo.example
              </a>
              <a href="tel:+919000000000" className="flex items-center gap-2 hover:underline">
                <Phone className="w-4 h-4" />
                +91 90000 00000
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>MyScape MEA, Financial District, Hyderabad 500032</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wide">Services</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-primary-foreground/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wide">Resources</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-primary-foreground/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-heading font-semibold mb-4 text-sm uppercase tracking-wide">Legal</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-primary-foreground/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Srihari Homeopathy. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-red-400" /> for holistic health
          </p>
        </div>
      </div>
    </footer>
  )
}
