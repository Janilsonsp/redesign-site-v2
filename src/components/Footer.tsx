import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-medical-dark text-primary-foreground">
      <div className="container mx-auto py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-hero rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">C3</span>
              </div>
              <div>
                <span className="font-bold text-lg">C3 Surgical</span>
                <span className="text-primary-foreground/70 text-sm block -mt-1">Market</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              Especializada na comercialização de equipamentos médicos e cirúrgicos 
              de alta tecnologia para hospitais, clínicas e profissionais da saúde.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Navegação</h4>
            <nav className="flex flex-col gap-2">
              <a href="#sobre" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                Sobre a Empresa
              </a>
              <a href="#produtos" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                Produtos
              </a>
              <a href="#diferenciais" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                Diferenciais
              </a>
              <a href="#contato" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                Contato
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contato</h4>
            <div className="space-y-3">
              <a 
                href="https://wa.me/5511996420960" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                (11) 99642-0960
              </a>
              <a 
                href="mailto:comercial@c3surgicalmarket.com.br"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                comercial@c3surgicalmarket.com.br
              </a>
              <div className="flex items-start gap-3 text-primary-foreground/70 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>
                  Av. Prof. Alfonso Bovero, 1057 – Conj. 78<br />
                  Vila Pompeia – São Paulo/SP
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <p>© {currentYear} C3 Surgical Market. Todos os direitos reservados.</p>
            <p>CNPJ: 00.000.000/0001-00</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
