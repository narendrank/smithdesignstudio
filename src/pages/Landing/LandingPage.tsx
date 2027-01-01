import { HeroCarousel } from '../../features/carousel/HeroCarousel';
import { TrustBar } from '../../features/landing/TrustBar';
import { StorySection } from '../../features/landing/StorySection';
import { ProductSection } from '../../features/landing/ProductSection';
import { WorkshopSection } from '../../features/landing/WorkshopSection';
import { EnquirySection } from '../../features/enquiry/EnquirySection';
import { AboutSection } from '../../features/landing/AboutSection';
import { TestimonialsSection } from '../../features/landing/TestimonialsSection';
import { ContactSection } from '../../features/landing/ContactSection';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function LandingPage() {
  useDocumentTitle('Handwoven Khadi & Natural Indigo', 'Explore naturally dyed khadi sarees, tunics, and stoles, or join an indigo dyeing, weaving, or crochet workshop at Smith Design Studio in Chennai.');
  return (
    <>
      <HeroCarousel />
      <TrustBar />
      <StorySection />
      <ProductSection />
      <TestimonialsSection />
      <AboutSection />
      <WorkshopSection />
      <EnquirySection />
      <ContactSection />
    </>
  );
}
