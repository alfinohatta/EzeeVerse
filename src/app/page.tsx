import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import ServicesSection from '@/components/sections/services';
import CollectionsSection from '@/components/sections/collections';
import PricingSection from '@/components/sections/pricing';
import TestimonialsSection from '@/components/sections/testimonials';
import PartnersSection from '@/components/sections/partners';
import EventsSection from '@/components/sections/events';
import FaqSection from '@/components/sections/faq';
import CareersSection from '@/components/sections/careers';
import ContactSection from '@/components/sections/contact';
import CryptoAdvisorySection from '@/components/sections/crypto-advisory';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <CollectionsSection />
      <PricingSection />
      <TestimonialsSection />
      <PartnersSection />
      <EventsSection />
      <FaqSection />
      <CryptoAdvisorySection />
      <CareersSection />
      <ContactSection />
    </>
  );
}
