'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FAQ {
  id: string
  question: string
  answer: string
  category: string
}

export function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <div className="space-y-3">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id
        return (
          <div key={faq.id} className="card p-0 overflow-hidden">
            <button
              type="button"
              onClick={() => toggle(faq.id)}
              className="w-full flex items-center justify-between p-4 sm:p-5 text-left min-h-[52px] hover:bg-cream/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-expanded={isOpen}
            >
              <span className="font-semibold text-primary-deep pr-4 text-[15px] sm:text-base">
                {faq.question}
              </span>
              <ChevronDown
                className={cn(
                  'w-5 h-5 shrink-0 text-primary transition-transform duration-200',
                  isOpen && 'rotate-180'
                )}
              />
            </button>
            <div
              className={cn(
                'grid transition-all duration-200 ease-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className="overflow-hidden">
                <p className="px-4 sm:px-5 pb-4 sm:pb-5 text-small text-muted leading-relaxed border-t border-botanical-border/60 pt-3">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
