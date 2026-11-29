import Seo from "@/components/Seo";
import HeroSection from "@/components/HeroSection";
import SpecialtiesSection from "@/components/SpecialtiesSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import ProcessSection from "@/components/ProcessSection";
import AboutSection from "@/components/AboutSection";
import DifferentialsSection from "@/components/DifferentialsSection";
import FAQSection from "@/components/FAQSection";
import { faqItems } from "@/data/faq";
import QuoteSection from "@/components/QuoteSection";
import ContactSection from "@/components/ContactSection";
import { faqJsonLd } from "@/lib/seo";

const Index = () => (
  <>
    <Seo
      title="C3 Surgical Market | Instrumentais e implantes cirúrgicos"
      description="Instrumentais, implantes e biomateriais cirúrgicos para ortopedia, artroscopia e cirurgia geral. Atendimento consultivo e orçamento pelo WhatsApp."
      path="/"
      preloadImage="/images/products/easyus-ultrassonico-1200.webp"
      jsonLd={faqJsonLd(faqItems)}
    />
    <HeroSection />
    <SpecialtiesSection />
    <FeaturedProducts />
    <ProcessSection />
    <AboutSection />
    <DifferentialsSection />
    <FAQSection />
    <QuoteSection />
    <ContactSection />
  </>
);

export default Index;
