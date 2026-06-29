'use client'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Car, Clock } from 'lucide-react'

export function LocationSection() {
  return (
    <section id="location" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Content */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 text-accent">
              <MapPin className="w-4 h-4" />
              <span className="text-sm tracking-[0.15em] uppercase font-medium">Location</span>
            </div>

            <SplitReveal
              as="h2"
              type="words"
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight"
              stagger={0.04}
              duration={0.8}
            >
              Find Us in Makindye, Kampala
            </SplitReveal>

            <div className="w-16 h-0.5 bg-accent" />

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Address</p>
                  <p className="text-sm text-muted-foreground">
                    Ggaba Bypass Road, Makindye
                    <br />
                    Kampala, Uganda
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Navigation className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Getting Here</p>
                  <p className="text-sm text-muted-foreground">
                    5 km from Kampala city centre via Ggaba Road
                    <br />
                    Located in a high-class residential area
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Car className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Airport Transfer</p>
                  <p className="text-sm text-muted-foreground">
                    Available upon request — just let us know
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">Check-in / Check-out</p>
                  <p className="text-sm text-muted-foreground">
                    Check-in: 2:00 PM | Check-out: 11:00 AM
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/Green+Valley+Hotel+Makindye+Kampala"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-lg border border-primary text-primary text-sm font-medium hover:bg-primary hover:text-white transition-all mt-2 w-fit"
            >
              <MapPin className="w-4 h-4" />
              Open in Google Maps
            </a>
          </div>

          {/* Map / Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-xl">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
                alt="Map showing Green Valley Hotel location in Kampala"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-lg text-center">
                  <MapPin className="w-8 h-8 text-accent mx-auto mb-2" />
                  <p className="text-sm font-heading font-bold text-foreground">Green Valley Hotel</p>
                  <p className="text-xs text-muted-foreground">Ggaba Bypass, Makindye</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
