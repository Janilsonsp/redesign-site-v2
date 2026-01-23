import { MessageCircle, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  const whatsappLink = "https://wa.me/5511996420960?text=Olá! Gostaria de mais informações sobre os produtos da C3 Surgical Market.";
  const emailLink = "mailto:comercial@c3surgicalmarket.com.br?subject=Solicitação de Informações - C3 Surgical Market";

  return (
    <section className="py-20 md:py-28 bg-gradient-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Content */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
            Precisa de mais informações ou orçamento?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10">
            Nossa equipe está pronta para te atender. Entre em contato e descubra 
            as melhores soluções para sua prática médica.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 gap-2 text-base px-8 py-6 shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                Falar pelo WhatsApp
                <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
            <a href={emailLink}>
              <Button 
                size="lg" 
                variant="outline"
                className="w-full sm:w-auto border-white/30 text-primary-foreground hover:bg-white/10 gap-2 text-base px-8 py-6"
              >
                <Mail className="w-5 h-5" />
                Enviar E-mail
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
