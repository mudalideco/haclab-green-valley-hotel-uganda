'use client'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    location: 'Nairobi, Kenya',
    text: 'The view of Lake Victoria from my room was breathtaking. The staff were incredibly warm and welcoming. I will definitely be coming back!',
    rating: 5,
  },
  {
    name: 'James K.',
    location: 'London, UK',
    text: 'Perfect location — quiet and serene yet close enough to the city. The restaurant serves excellent local cuisine. Highly recommended.',
    rating: 5,
  },
  {
    name: 'Grace A.',
    location: 'Kampala, Uganda',
    text: 'We held our company retreat at Green Valley and it was flawless. The conference facilities are modern and the team went above and beyond.',
    rating: 5,
  },
  {
    name: 'David O.',
    location: 'Accra, Ghana',
    text: 'A hidden gem in Kampala. The gym is well-equipped, breakfast is generous, and the sunset from the lounge is unforgettable.',
    rating: 4,
  },
]

export function TestimonialsSection() {
  return (
    <section className="section-padding bg-surface">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-accent text-sm tracking-[0.15em] uppercase font-medium mb-3">
            Testimonials
          </p>
          <SplitReveal
            as="h2"
            type="words"
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
            stagger={0.04}
            duration={0.8}
          >
            What Our Guests Say
          </SplitReveal>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background rounded-xl p-6 md:p-8 border border-border/50 relative"
            >
              <Quote className="w-8 h-8 text-primary/10 absolute top-4 right-4" />
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < testimonial.rating ? 'text-accent fill-accent' : 'text-border'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed mb-4">&ldquo;{testimonial.text}&rdquo;</p>
              <div>
                <p className="text-sm font-heading font-bold text-foreground">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
