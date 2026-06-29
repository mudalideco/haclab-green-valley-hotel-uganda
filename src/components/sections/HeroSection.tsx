'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { MagneticButton } from '@/components/primitives/MagneticButton'
import { ChevronDown } from 'lucide-react'
import { SplitReveal } from '@/components/primitives/SplitReveal'

export function HeroSection() {
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
    tl.fromTo(bgRef.current, { scale: 1.1 }, { scale: 1, duration: 1.1 })
      .fromTo(subtitleRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.4)
  }, [])

  return (
    <section id="hero" className="relative h-screen min-h-[600px] max-h-[900px] overflow-hidden">
      {/* Background with Parallax */}
      <div ref={bgRef} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1920&q=80"
          alt="Lake Victoria view from Green Valley Hotel"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
      </div>
      {/* Overlay */}
      <div className="absolute inset-0 overlay-gradient" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <p className="text-accent text-sm md:text-base tracking-[0.2em] uppercase mb-4 font-medium">
          Welcome to
        </p>
        <SplitReveal
          as="h1"
          type="chars"
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white leading-tight max-w-4xl"
          stagger={0.06}
          duration={1.1}
        >
          Green Valley
        </SplitReveal>
        <br />
        <SplitReveal
          as="span"
          type="chars"
          className="text-accent text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-heading font-bold"
          stagger={0.06}
          duration={1.1}
        >
          Hotel
        </SplitReveal>
        <p ref={subtitleRef} className="mt-6 text-base sm:text-lg md:text-xl text-white/80 max-w-2xl font-light opacity-0">
          Your serene lakeside escape overlooking Lake Victoria.
          <br className="hidden sm:block" />
          Luxury accommodation, fine dining & unforgettable moments in Kampala.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton>
            <a
              href="https://wa.me/256772508599"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-accent hover:bg-accent-hover px-8 text-sm font-medium text-white shadow-lg transition-all hover:shadow-xl"
            >
              Book Your Stay
            </a>
          </MagneticButton>
          <a
            href="#rooms"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-white/30 text-white px-8 text-sm font-medium hover:bg-white/10 transition-all"
          >
            Explore Rooms
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a href="#welcome" aria-label="Scroll down">
          <ChevronDown className="w-6 h-6 text-white/70" />
        </a>
      </div>
    </section>
  )
}