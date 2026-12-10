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
      {faqs.map((faq) => (
        <div
          key={faq.id}
          className="card p-0 overflow-hidden"
        >
          <button
            onClick={() => toggle(faq.id)}
            className="w-full flex items-center justify-between p-4 sm:p-5 text-left"
            aria-expanded={openId === faq.id}
          >
            <span className="font-medium text-dark-text pr-4 text-sm sm:text-base">{faq.question}</span>
            <ChevronDown
              className={cn(
                'w-5 h-5 shrink-0 text-primary transition-transform duration-200',
                openId === faq.id && 'rotate-180'
              )}
            />
          </button>
          <div
            className={cn(
              'overflow-hidden transition-all duration-200',
              openId === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            )}
          >
            <p className="px-4 sm:px-5 pb-4 sm:pb-5 text-small text-muted leading-relaxed">
              {faq.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
