'use client'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion } from 'framer-motion'
import {
  Dumbbell,
  Car,
  Wifi,
  Coffee,
  ParkingCircle,
  Shield,
  Wind,
  ConciergeBell,
} from 'lucide-react'

const AMENITIES = [
  { icon: Dumbbell, title: 'Fitness Gym', description: 'Stay active in our well-equipped gym' },
  { icon: Coffee, title: 'Free Breakfast', description: 'Complimentary breakfast for all guests' },
  { icon: Wifi, title: 'Free WiFi', description: 'High-speed internet throughout the hotel' },
  { icon: ParkingCircle, title: 'Free Parking', description: 'Secure parking for all guests' },
  { icon: Wind, title: 'Lake Breeze', description: 'Natural cooling with stunning lake views' },
  { icon: ConciergeBell, title: '24/7 Service', description: 'Front desk and room service always available' },
  { icon: Shield, title: 'Secure', description: '24-hour security and CCTV surveillance' },
  { icon: Car, title: 'Airport Transfers', description: 'Convenient pickup and drop-off available' },
]

export function AmenitiesSection() {
  return (
    <section id="amenities" className="section-padding bg-background">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-accent text-sm tracking-[0.15em] uppercase font-medium mb-3">
            Hotel Amenities
          </p>
          <SplitReveal
            as="h2"
            type="words"
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
            stagger={0.04}
            duration={0.8}
          >
            Everything You Need
          </SplitReveal>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            We provide all the comforts of home and more, ensuring your stay is as enjoyable as possible.
          </p>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {AMENITIES.map((amenity, index) => (
            <motion.div
              key={amenity.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex flex-col items-center text-center p-5 md:p-6 rounded-xl bg-surface border border-border/50 hover:border-primary/20 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center mb-3">
                <amenity.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-sm md:text-base font-heading font-bold text-foreground mb-1">
                {amenity.title}
              </h3>
              <p className="text-xs text-muted-foreground">{amenity.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
