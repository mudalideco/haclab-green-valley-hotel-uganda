'use client'
import { useState } from 'react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    question: 'Do you offer airport transfers?',
    answer:
      'Yes, we provide airport transfer services upon request. Please contact us at least 24 hours before your arrival to arrange pickup from Entebbe International Airport.',
  },
  {
    question: 'Is breakfast included in the room rate?',
    answer:
      'Yes, complimentary breakfast is included for all guests. We serve a selection of local and international breakfast options from 7:00 AM to 10:00 AM.',
  },
  {
    question: 'Do you have free WiFi?',
    answer:
      'Absolutely. High-speed WiFi is available throughout the hotel, including all rooms, the restaurant, and lounge areas, at no extra cost.',
  },
  {
    question: 'What are your check-in and check-out times?',
    answer:
      'Check-in is from 2:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request subject to availability.',
  },
  {
    question: 'Can you accommodate large groups or events?',
    answer:
      'Yes, we have conference facilities and event spaces that can accommodate up to 200 guests. Contact us for customized packages for weddings, corporate events, and social gatherings.',
  },
  {
    question: 'Is parking available?',
    answer:
      'Yes, we offer free secure parking for all our guests. The parking area is monitored by 24-hour CCTV surveillance.',
  },
]

function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string
  answer: string
  isOpen: boolean
  onClick: () => void
}) {
  return (
    <div className="border-b border-border/50">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-4 md:py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-sm md:text-base font-medium text-foreground pr-4">{question}</span>
        <ChevronDown
          className={`w-4 h-4 text-accent flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-sm text-muted-foreground pb-4 md:pb-5 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="section-padding bg-surface">
      <div className="container-narrow max-w-3xl">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-accent text-sm tracking-[0.15em] uppercase font-medium mb-3">
            FAQs
          </p>
          <SplitReveal
            as="h2"
            type="words"
            className="text-3xl md:text-4xl font-heading font-bold text-foreground"
            stagger={0.04}
            duration={0.8}
          >
            Frequently Asked Questions
          </SplitReveal>
        </div>

        {/* FAQ List */}
        <div className="bg-background rounded-xl px-4 md:px-8 border border-border/50">
          {FAQS.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
