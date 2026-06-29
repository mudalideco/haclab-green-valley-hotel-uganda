'use client'
import { useState } from 'react'
import { SplitReveal } from '@/components/primitives/SplitReveal'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80',
    alt: 'Hotel exterior with lake view',
    category: 'Exterior',
  },
  {
    src: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
    alt: 'Lobby and reception area',
    category: 'Lobby',
  },
  {
    src: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80',
    alt: 'Luxurious hotel room',
    category: 'Rooms',
  },
  {
    src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    alt: 'Modern double room',
    category: 'Rooms',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    alt: 'Restaurant interior',
    category: 'Dining',
  },
  {
    src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80',
    alt: 'Bar and lounge area',
    category: 'Dining',
  },
  {
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    alt: 'Executive suite living area',
    category: 'Rooms',
  },
  {
    src: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&q=80',
    alt: 'Cozy hotel room interior',
    category: 'Rooms',
  },
]

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)

  const goNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % GALLERY_IMAGES.length)
    }
  }
  const goPrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)
    }
  }

  return (
    <section id="gallery" className="section-padding bg-surface">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-accent text-sm tracking-[0.15em] uppercase font-medium mb-3">
            Photo Gallery
          </p>
          <SplitReveal
            as="h2"
            type="words"
            className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
            stagger={0.04}
            duration={0.8}
          >
            A Visual Tour of Green Valley
          </SplitReveal>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Explore our hotel through these snapshots of our spaces, views, and ambiance.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.button
              key={image.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => openLightbox(index)}
              className={`relative overflow-hidden rounded-lg group cursor-pointer ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
              aria-label={`View ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                style={{ minHeight: index === 0 ? '300px' : '160px' }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              <span className="absolute bottom-2 left-2 text-xs text-white bg-black/50 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                {image.category}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); goPrev() }}
              className="absolute left-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.img
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={GALLERY_IMAGES[selectedIndex].src}
              alt={GALLERY_IMAGES[selectedIndex].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              onClick={(e) => { e.stopPropagation(); goNext() }}
              className="absolute right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute bottom-4 text-white/70 text-sm">
              {selectedIndex + 1} / {GALLERY_IMAGES.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
