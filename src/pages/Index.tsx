import Seo from "@/components/Seo";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SpecialtiesSection from "@/components/SpecialtiesSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import DifferentialsSection from "@/components/DifferentialsSection";
import QuoteSection from "@/components/QuoteSection";
import ContactSection from "@/components/ContactSection";

const Index = () => (
  <>
    <Seo
      title="C3 Surgical Market | Equipamentos Médicos e Cirúrgicos"
      description="C3 Surgical Market - Equipamentos médicos e cirúrgicos de alta tecnologia para hospitais, clínicas e centros cirúrgicos. Ortopedia, artroscopia e cirurgia geral."
      path="/"
      preloadImage="/images/products/easyendo-grampeador-1200.webp"
    />
    <HeroSection />
    <AboutSection />
    <SpecialtiesSection />
    <FeaturedProducts />
    <DifferentialsSection />
    <QuoteSection />
    <ContactSection />
  </>
);

export default Index;
