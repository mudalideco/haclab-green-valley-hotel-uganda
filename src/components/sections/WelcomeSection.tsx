'use client'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function WelcomeSection() {
  return (
    <section id="welcome" className="section-padding bg-surface">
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
                src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80"
                alt="Green Valley Hotel lakeside view"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
            </div>
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -left-6 bg-primary text-white p-5 rounded-xl shadow-lg hidden md:block"
            >
              <p className="text-3xl font-heading font-bold">15+</p>
              <p className="text-sm text-white/80">Years of Excellence</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 text-accent">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm tracking-[0.15em] uppercase font-medium">About Us</span>
            </div>

            <SplitReveal
              as="h2"
              type="words"
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight"
              stagger={0.04}
              duration={0.8}
            >
              Your Lakeside Retreat in the Heart of Kampala
            </SplitReveal>

            <div className="w-16 h-0.5 bg-accent" />

            <p className="text-muted-foreground leading-relaxed">
              Nestled in the tranquil high-class residential area of Makindye, Green Valley Hotel offers
              a unique ambiance overlooking the sparkling waters of Lake Victoria. Just 5 km from
              Kampala&apos;s city centre on Ggaba Road, we provide a serene escape without sacrificing
              urban convenience.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you&apos;re visiting for business or leisure, experience warm Ugandan hospitality
              paired with modern comforts — from our well-appointed rooms and suites to our
              restaurant, bar, and conference facilities.
            </p>

            <div className="flex flex-wrap gap-8 pt-4">
              <div>
                <p className="text-2xl font-heading font-bold text-primary">5 km</p>
                <p className="text-sm text-muted-foreground">From City Centre</p>
              </div>
              <div>
                <p className="text-2xl font-heading font-bold text-primary">Lake View</p>
                <p className="text-sm text-muted-foreground">Victoria Panorama</p>
              </div>
              <div>
                <p className="text-2xl font-heading font-bold text-primary">Free</p>
                <p className="text-sm text-muted-foreground">Breakfast & WiFi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
