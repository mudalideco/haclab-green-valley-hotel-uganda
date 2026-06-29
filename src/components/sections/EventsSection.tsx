'use client'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion } from 'framer-motion'
import { Building2, CalendarCheck, Users, Presentation } from 'lucide-react'

const EVENT_TYPES = [
  {
    icon: Building2,
    title: 'Corporate Events',
    description: 'Fully equipped conference rooms for meetings, seminars, and workshops.',
    capacity: 'Up to 100 guests',
  },
  {
    icon: CalendarCheck,
    title: 'Weddings & Receptions',
    description: 'Celebrate your special day with a stunning Lake Victoria backdrop.',
    capacity: 'Up to 200 guests',
  },
  {
    icon: Users,
    title: 'Social Gatherings',
    description: 'Birthday parties, anniversaries, and private dinners crafted to perfection.',
    capacity: 'Flexible arrangements',
  },
  {
    icon: Presentation,
    title: 'Conference Facilities',
    description: 'Modern AV equipment, high-speed WiFi, and dedicated event coordination.',
    capacity: 'Full-day & half-day packages',
  },
]

export function EventsSection() {
  return (
    <section id="events" className="section-padding bg-muted">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-accent text-sm tracking-[0.15em] uppercase font-medium mb-3">
            Events & Conferences
          </p>
          <SplitReveal
            as="h2"
            type="words"
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
            stagger={0.04}
            duration={0.8}
          >
            Host Your Next Event With Us
          </SplitReveal>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            From corporate meetings to dream weddings, our versatile spaces bring your vision to life.
          </p>
        </div>

        {/* Event Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EVENT_TYPES.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-surface rounded-xl p-6 border border-border/50 hover:border-accent/30 transition-all shadow-sm hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-full bg-accent-light flex items-center justify-center mb-4">
                <event.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-heading font-bold text-foreground mb-2">{event.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
              <span className="inline-block text-xs font-medium text-primary bg-primary-light px-3 py-1 rounded-full">
                {event.capacity}
              </span>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/256772508599"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-12 px-8 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-all shadow-md"
          >
            <CalendarCheck className="w-4 h-4" />
            Inquire About Events
          </a>
        </div>
      </div>
    </section>
  )
}
