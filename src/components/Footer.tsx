import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Logo from "@/components/brand/Logo";
import HoneycombPattern from "@/components/brand/HoneycombPattern";
import { openConsentPreferences } from "@/lib/analytics";
import { siteConfig, whatsappLink } from "@/config/site";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0" aria-hidden="true">
        <HoneycombPattern className="absolute inset-0 h-full w-full" opacity={0.05} />
      </div>

      <div className="container-wide relative z-10 py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div>
            <Link to="/" aria-label="C3 Surgical Market — página inicial">
              <Logo loading="lazy" className="h-10 md:h-12" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-silver/65">
              Especializada na comercialização de materiais cirúrgicos de alta tecnologia
              para hospitais, clínicas e profissionais da saúde em todo o Brasil.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da C3 Surgical Market"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-silver/70 transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn da C3 Surgical Market"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-silver/70 transition-colors hover:border-gold/50 hover:text-gold"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-gold">
              Navegação
            </p>
            <nav className="mt-5 flex flex-col gap-3 text-sm text-silver/70" aria-label="Rodapé">
              <Link to="/#sobre" className="transition-colors hover:text-white">
                Sobre a Empresa
              </Link>
              <Link to="/produtos" className="transition-colors hover:text-white">
                Produtos
              </Link>
              <Link to="/#diferenciais" className="transition-colors hover:text-white">
                Diferenciais
              </Link>
              <Link to="/#contato" className="transition-colors hover:text-white">
                Contato
              </Link>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Sitemap.xml
              </a>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Robots.txt
              </a>
              <Link to="/politica-de-privacidade" className="transition-colors hover:text-white">
                Política de privacidade
              </Link>
            </nav>
          </div>

          <div>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-gold">
              Contato
            </p>
            <div className="mt-5 space-y-4 text-sm text-silver/70">
              <a
                href={`tel:+${siteConfig.phone.number}`}
                className="flex items-start gap-3 transition-colors hover:text-white"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{siteConfig.phone.display} — Fixo</span>
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-white"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{siteConfig.whatsapp.display} — WhatsApp</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-3 transition-colors hover:text-white"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="break-all">{siteConfig.email}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.district} – {siteConfig.address.city}/{siteConfig.address.state}
                  <br />
                  {siteConfig.address.zip}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-silver/50 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>© {year} C3 Surgical Market. Todos os direitos reservados.</p>
            <button
              type="button"
              onClick={openConsentPreferences}
              className="underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              Preferências de cookies
            </button>
          </div>
          <a
            href={`https://wa.me/${siteConfig.developer.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Desenvolvido por {siteConfig.developer.name} | WhatsApp: {siteConfig.developer.display}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
