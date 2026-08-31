import { FaqSection } from "@/components/faq-section";
import { FloatingWhatsAppButton } from "@/components/floating-whatsapp-button";
import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TestimonialsSection } from "@/components/testimonials-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ServicesSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <SiteFooter />
      <FloatingWhatsAppButton />
    </>
  );
}
