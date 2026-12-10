import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import { BrandWordmark } from '@/components/brand/BrandWordmark'

const FOOTER_LINKS = {
  services: [
    { href: '/services', label: 'Video Consultation' },
    { href: '/services', label: 'Audio Consultation' },
    { href: '/services', label: 'Follow-up Visits' },
    { href: '/book', label: 'Book Consultation' },
  ],
  resources: [
    { href: '/about', label: 'About Doctor' },
    { href: '/articles', label: 'Health Articles' },
    { href: '/faqs', label: 'FAQs' },
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/contact', label: 'Contact Us' },
  ],
  legal: [
    { href: '/policies/privacy', label: 'Privacy Policy' },
    { href: '/policies/terms', label: 'Terms of Service' },
    { href: '/policies/cancellation', label: 'Cancellation Policy' },
    { href: '/policies/consent', label: 'Telemedicine Consent' },
  ],
}

export default function PublicFooter() {
  return (
    <footer className="relative bg-primary-dark text-ivory overflow-hidden">
      {/* Subtle botanical silhouette */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none absolute -right-10 -bottom-10 w-64 h-64 opacity-[0.06]"
        fill="none"
      >
        <path
          d="M28 212C34 114 102 44 212 34C202 144 132 206 28 212Z"
          fill="#C7D9B5"
        />
      </svg>

      {/* Emergency disclaimer bar */}
      <div className="bg-black/20 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs sm:text-sm text-center text-ivory/90">
          <span className="font-semibold text-champagne">Emergency Notice:</span> For medical emergencies, please call 108 or visit your nearest hospital. This platform is for non-emergency consultations only.
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <BrandWordmark variant="light" size="sm" className="mb-4" />
            <p className="text-sm text-ivory/80 leading-relaxed mb-5">
              Thoughtful, individualized homeopathic care delivered online with calm clinical guidance and holistic wellness support.
            </p>
            <div className="space-y-2.5 text-sm text-ivory/85">
              <a href="mailto:hello@srihari-demo.example" className="flex items-center gap-2.5 hover:text-champagne transition-colors">
                <Mail className="w-4 h-4 text-fresh-sage shrink-0" />
                <span>hello@srihari-demo.example</span>
              </a>
              <a href="tel:+919000000000" className="flex items-center gap-2.5 hover:text-champagne transition-colors">
                <Phone className="w-4 h-4 text-fresh-sage shrink-0" />
                <span>+91 90000 00000</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-fresh-sage mt-0.5 shrink-0" />
                <span>Hyderabad, Telangana (Online-First Practice)</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-body font-bold text-xs uppercase tracking-[2px] text-fresh-sage mb-4">
              Consultations
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-ivory/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-body font-bold text-xs uppercase tracking-[2px] text-fresh-sage mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ivory/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-body font-bold text-xs uppercase tracking-[2px] text-fresh-sage mb-4">
              Policies
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ivory/80 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/70">
          <p>&copy; {new Date().getFullYear()} Dr. Srihari&rsquo;s Homeopathy &amp; Wellness. All rights reserved.</p>
          <p>Mon&ndash;Sat 09:00&ndash;18:00 IST</p>
        </div>
      </div>
    </footer>
  )
}
