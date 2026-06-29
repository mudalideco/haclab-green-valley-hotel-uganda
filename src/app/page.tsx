import { Header } from '@/components/sections/Header'
import { HeroSection } from '@/components/sections/HeroSection'
import { WelcomeSection } from '@/components/sections/WelcomeSection'
import { RoomsSection } from '@/components/sections/RoomsSection'
import { RestaurantSection } from '@/components/sections/RestaurantSection'
import { BarLoungeSection } from '@/components/sections/BarLoungeSection'
import { AmenitiesSection } from '@/components/sections/AmenitiesSection'
import { EventsSection } from '@/components/sections/EventsSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'
import { LocationSection } from '@/components/sections/LocationSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { SpecialOffers } from '@/components/sections/SpecialOffers'
import { ContactSection } from '@/components/sections/ContactSection'
import { FAQSection } from '@/components/sections/FAQSection'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WelcomeSection />
        <RoomsSection />
        <RestaurantSection />
        <BarLoungeSection />
        <AmenitiesSection />
        <EventsSection />
        <GallerySection />
        <WhyChooseUs />
        <LocationSection />
        <TestimonialsSection />
        <SpecialOffers />
        <ContactSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  )
}
