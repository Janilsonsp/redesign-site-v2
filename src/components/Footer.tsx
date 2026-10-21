import { Phone, Mail, MapPin, MessageCircle, Instagram, Linkedin } from "lucide-react";
import logo from "@/assets/logo.png";
import { openConsentPreferences } from "@/lib/analytics";

const Footer = () => {
  return (
    <footer className="bg-medical-dark text-primary-foreground">
      <div className="container mx-auto py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <a href="#" className="inline-block">
              <img
                src={logo}
                alt="C3 Surgical Market"
                className="h-16 md:h-20 w-auto brightness-0 invert"
              />
            </a>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              Especializada na comercialização de materiais cirúrgicos de alta tecnologia
              para hospitais, clínicas e profissionais da saúde em todo o Brasil.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="https://www.instagram.com/c3surgicalmarket"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/c3-surgical-market/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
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
              <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                Sitemap.xml
              </a>
              <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm">
                Robots.txt
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-lg">Contato</h4>
            <div className="space-y-3">
              <a
                href="tel:+551138734623"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                (11) 3873-4623 — Fixo
              </a>
              <a
                href="https://wa.me/5511985109056"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                (11) 98510-9056 — WhatsApp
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
                  Pompeia – São Paulo/SP – 05019-011
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <p>© 2026 C3 Surgical Market. Todos os direitos reservados.</p>
              <button
                type="button"
                onClick={openConsentPreferences}
                className="hover:text-primary-foreground transition-colors underline-offset-4 hover:underline"
              >
                Preferências de cookies
              </button>
            </div>
            <a
              href="https://wa.me/5511966420960"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground transition-colors"
            >
              Desenvolvido por JDWebStudio | WhatsApp: (11) 96642-0960
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
