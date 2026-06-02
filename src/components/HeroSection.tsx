import { ArrowRight, ShieldCheck, Award, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-surgical.jpg";

const HeroSection = () => {
  const whatsappLink =
    "https://wa.me/5511985109056?text=Olá! Gostaria de mais informações sobre os produtos da C3 Surgical Market.";

  return (
    <section className="relative min-h-screen flex items-center pt-28 md:pt-32 overflow-hidden bg-[hsl(210,40%,6%)]">
      {/* Background image full-bleed */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
        />
        {/* Layered overlays for editorial depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(210,50%,8%)]/95 via-[hsl(210,50%,8%)]/70 to-[hsl(210,50%,8%)]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(210,50%,6%)] via-transparent to-[hsl(210,50%,6%)]/40" />
        {/* Accent glow */}
        <div className="absolute top-1/3 right-0 w-[40rem] h-[40rem] bg-[hsl(195,85%,40%)]/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-1/4 w-[30rem] h-[30rem] bg-[hsl(45,85%,55%)]/10 blur-[100px] rounded-full" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-3xl space-y-8 animate-slide-up">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-[hsl(45,85%,65%)]" />
            <span className="text-xs font-medium text-white/80 tracking-wider uppercase">
              Tecnologia Cirúrgica de Alta Performance
            </span>
          </div>

          {/* Display headline */}
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] text-white">
            Precisão que <br />
            <span className="italic font-light text-[hsl(45,85%,65%)]">transforma</span>
            <br />
            cada cirurgia.
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-white/70 max-w-xl leading-relaxed">
            Distribuímos soluções cirúrgicas de ponta para hospitais, clínicas e
            profissionais que não aceitam menos do que excelência em cada procedimento.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white text-[hsl(210,70%,20%)] hover:bg-white/90 transition-all gap-2 text-base px-8 py-6 font-semibold rounded-full shadow-2xl"
              >
                Fale com um especialista
                <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
            <a href="#produtos">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-white/20 bg-white/5 backdrop-blur text-white hover:bg-white/10 hover:text-white text-base px-8 py-6 rounded-full"
              >
                Explorar catálogo
              </Button>
            </a>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 pt-8 border-t border-white/10 mt-4">
            <div className="flex items-center gap-2 text-white/60">
              <ShieldCheck className="w-4 h-4 text-[hsl(45,85%,65%)]" />
              <span className="text-sm">Registro ANVISA</span>
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <Award className="w-4 h-4 text-[hsl(45,85%,65%)]" />
              <span className="text-sm">ISO 13485</span>
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <Sparkles className="w-4 h-4 text-[hsl(45,85%,65%)]" />
              <span className="text-sm">Atendimento nacional</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative side number */}
      <div className="hidden lg:block absolute right-12 bottom-12 text-right">
        <div className="text-white/20 text-xs tracking-[0.3em] uppercase mb-2">
          Est. C3 Surgical
        </div>
        <div className="font-display text-white/10 text-[8rem] leading-none font-bold">
          C3
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
