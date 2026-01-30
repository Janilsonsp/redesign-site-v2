import { ArrowRight, Shield, Award, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const whatsappLink = "https://wa.me/5511996420960?text=Olá! Gostaria de mais informações sobre os produtos da C3 Surgical Market.";

  return (
    <section className="relative min-h-screen flex items-center pt-32 md:pt-28 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-medical-light via-background to-background" />
      <div className="absolute top-20 right-0 w-1/2 h-1/2 bg-gradient-hero opacity-5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-accent opacity-5 blur-3xl rounded-full" />
      
      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Qualidade e Conformidade</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Tecnologia e precisão em{" "}
              <span className="text-gradient">equipamentos médicos</span>{" "}
              e cirúrgicos
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Soluções confiáveis para hospitais, clínicas e centros cirúrgicos. 
              Equipamentos de alta tecnologia com suporte especializado.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-hero hover:opacity-90 transition-opacity gap-2 text-base px-8 py-6">
                  Fale com um especialista
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <a href="#produtos">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary/30 hover:bg-primary/5 text-base px-8 py-6">
                  Ver produtos
                </Button>
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Award className="w-5 h-5 text-primary" />
                <span className="text-sm">Produtos certificados</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Stethoscope className="w-5 h-5 text-primary" />
                <span className="text-sm">Atendimento especializado</span>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative lg:h-[600px] flex items-center justify-center">
            <div className="relative w-full max-w-lg mx-auto">
              {/* Main Image Container */}
              <div className="relative bg-card rounded-3xl shadow-xl overflow-hidden border border-border">
                <div className="aspect-[4/3] bg-gradient-to-br from-medical-light to-secondary flex items-center justify-center p-8">
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 mx-auto bg-gradient-hero rounded-2xl flex items-center justify-center animate-float">
                      <Stethoscope className="w-12 h-12 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">Equipamentos Cirúrgicos</h3>
                      <p className="text-muted-foreground text-sm">Alta tecnologia e precisão</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 bg-card rounded-xl shadow-lg p-4 border border-border animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-trust-green/10 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-trust-green" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">ANVISA</p>
                    <p className="text-muted-foreground text-xs">Registrado</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-card rounded-xl shadow-lg p-4 border border-border animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">ISO 13485</p>
                    <p className="text-muted-foreground text-xs">Certificado</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
