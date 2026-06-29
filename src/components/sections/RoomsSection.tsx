'use client'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion } from 'framer-motion'
import { Bed, ShieldCheck } from 'lucide-react'

const ROOMS = [
  {
    title: 'Single Room',
    description: 'Comfortable single accommodation with lake view, perfect for solo business travelers.',
    price: 'From $65',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80',
    features: ['King Bed', 'Lake View', 'Free WiFi', 'En-suite Bathroom'],
  },
  {
    title: 'Double Room',
    description: 'Spacious room with two beds, ideal for friends or colleagues touring Kampala.',
    price: 'From $85',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80',
    features: ['Two Beds', 'Garden View', 'Free WiFi', 'Flat-screen TV'],
  },
  {
    title: 'Twin Room',
    description: 'Bright and airy twin beds room with modern furnishings and city views.',
    price: 'From $80',
    image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=600&q=80',
    features: ['Twin Beds', 'City View', 'Work Desk', 'Coffee Station'],
  },
  {
    title: 'Executive Suite',
    description: 'Our premier suite with panoramic Lake Victoria views, separate living area, and premium amenities.',
    price: 'From $130',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80',
    features: ['Living Room', 'Lake Panorama', 'King Bed', 'Mini Bar'],
  },
]

export function RoomsSection() {
  return (
    <section id="rooms" className="section-padding bg-background">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-accent text-sm tracking-[0.15em] uppercase font-medium mb-3">
            Accommodation
          </p>
          <SplitReveal
            as="h2"
            type="words"
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
            stagger={0.04}
            duration={0.8}
          >
            Rooms & Suites
          </SplitReveal>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Choose from our range of well-appointed rooms, each designed for your comfort and relaxation.
          </p>
        </div>

        {/* Room Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {ROOMS.map((room, index) => (
            <motion.article
              key={room.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-border/50"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 right-3 bg-accent text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  {room.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">{room.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{room.description}</p>
                <div className="flex flex-wrap gap-3">
                  {room.features.map((feature) => (
                    <span
                      key={feature}
                      className="inline-flex items-center gap-1.5 text-xs text-foreground/70 bg-muted px-2.5 py-1.5 rounded-full"
                    >
                      <ShieldCheck className="w-3 h-3 text-primary" />
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/256772508599"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-12 px-8 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-hover transition-all shadow-md hover:shadow-lg"
          >
            <Bed className="w-4 h-4" />
            Book a Room
          </a>
        </div>
      </div>
    </section>
  )
}
