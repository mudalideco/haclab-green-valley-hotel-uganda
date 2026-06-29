'use client'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion } from 'framer-motion'
import { UtensilsCrossed, Clock, Star } from 'lucide-react'

export function RestaurantSection() {
  return (
    <section id="restaurant" className="section-padding bg-muted">
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Content */}
          <div className="flex flex-col gap-6 order-2 md:order-1">
            <div className="flex items-center gap-2 text-accent">
              <UtensilsCrossed className="w-4 h-4" />
              <span className="text-sm tracking-[0.15em] uppercase font-medium">Restaurant & Dining</span>
            </div>

            <SplitReveal
              as="h2"
              type="words"
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight"
              stagger={0.04}
              duration={0.8}
            >
              Culinary Delights with a Lake View
            </SplitReveal>

            <div className="w-16 h-0.5 bg-accent" />

            <p className="text-muted-foreground leading-relaxed">
              Savor a delightful culinary journey at our on-site restaurant. From traditional Ugandan
              dishes to international cuisine, our chefs prepare every meal with the freshest local
              ingredients.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              {[
                { icon: Clock, label: 'Open Daily', value: '7:00 AM - 10:00 PM' },
                { icon: Star, label: 'Cuisine', value: 'Local & International' },
                { icon: UtensilsCrossed, label: 'Breakfast', value: 'Complimentary for guests' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                    <p className="text-sm font-medium text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative order-1 md:order-2"
          >
            <div className="relative overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
                alt="Green Valley Hotel Restaurant"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
