'use client'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion } from 'framer-motion'
import { Gift, Percent, CalendarCheck, ArrowRight } from 'lucide-react'

const OFFERS = [
  {
    icon: Percent,
    title: 'Early Bird Special',
    description: 'Book 14 days in advance and enjoy 15% off your entire stay.',
    color: 'bg-primary-light',
    iconColor: 'text-primary',
  },
  {
    icon: Gift,
    title: 'Weekend Getaway',
    description: 'Stay Friday to Sunday and receive a complimentary dinner for two.',
    color: 'bg-accent-light',
    iconColor: 'text-accent',
  },
  {
    icon: CalendarCheck,
    title: 'Corporate Rate',
    description: 'Special rates for business travelers booking 3+ nights.',
    color: 'bg-primary-light',
    iconColor: 'text-primary',
  },
]

export function SpecialOffers() {
  return (
    <section className="section-padding bg-muted">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-accent text-sm tracking-[0.15em] uppercase font-medium mb-3">
            Special Offers
          </p>
          <SplitReveal
            as="h2"
            type="words"
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
            stagger={0.04}
            duration={0.8}
          >
            Exclusive Packages
          </SplitReveal>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Make the most of your stay with our carefully curated offers.
          </p>
        </div>

        {/* Offers */}
        <div className="grid md:grid-cols-3 gap-6">
          {OFFERS.map((offer, index) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-surface rounded-xl p-6 border border-border/50 shadow-sm hover:shadow-md transition-all"
            >
              <div
                className={`w-12 h-12 rounded-full ${offer.color} flex items-center justify-center mb-4`}
              >
                <offer.icon className={`w-6 h-6 ${offer.iconColor}`} />
              </div>
              <h3 className="text-lg font-heading font-bold text-foreground mb-2">{offer.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{offer.description}</p>
              <a
                href="https://wa.me/256772508599"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover transition-colors"
              >
                Inquire Now
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
