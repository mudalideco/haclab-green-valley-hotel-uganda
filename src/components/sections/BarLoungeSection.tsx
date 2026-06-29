'use client'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion } from 'framer-motion'
import { Wine, Music, Heart } from 'lucide-react'

export function BarLoungeSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80"
                alt="Green Valley Hotel Bar and Lounge"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </motion.div>

          {/* Content */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 text-accent">
              <Wine className="w-4 h-4" />
              <span className="text-sm tracking-[0.15em] uppercase font-medium">Bar & Lounge</span>
            </div>

            <SplitReveal
              as="h2"
              type="words"
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight"
              stagger={0.04}
              duration={0.8}
            >
              Sunset Cocktails &amp; Good Vibes
            </SplitReveal>

            <div className="w-16 h-0.5 bg-accent" />

            <p className="text-muted-foreground leading-relaxed">
              Unwind at our bar and lounge after a day of exploring Kampala. Enjoy expertly crafted
              cocktails, chilled beers, and fine wines while soaking in the warm evening ambiance
              with views over Makindye.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              {[
                { icon: Wine, label: 'Drinks Menu', value: 'Cocktails, wines, beers & spirits' },
                { icon: Music, label: 'Ambiance', value: 'Relaxed lounge with background music' },
                { icon: Heart, label: 'Happy Hour', value: 'Daily 5:00 PM - 7:00 PM' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent-light flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                    <p className="text-sm font-medium text-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
