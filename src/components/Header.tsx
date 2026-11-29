import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";
import Logo from "@/components/brand/Logo";
import HoneycombPattern from "@/components/brand/HoneycombPattern";
import { siteConfig, whatsappLink } from "@/config/site";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        isScrolled
          ? "border-white/10 bg-navy-950/95 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.8)] backdrop-blur-md"
          : "border-white/5 bg-navy-950/90 backdrop-blur"
      }`}
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <HoneycombPattern className="absolute inset-0 h-full w-full" opacity={0.07} />
      </div>

      <div className="relative z-10 hidden border-b border-white/5 md:block">
        <div className="container-wide flex h-9 items-center justify-between text-[0.75rem] text-silver/80">
          <div className="flex items-center gap-6 uppercase">
            <a
              href={`tel:+${siteConfig.phone.number}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {siteConfig.phone.display}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {siteConfig.email}
            </a>
          </div>
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-silver/60">
            Atendimento nacional
          </p>
        </div>
      </div>

      <div className="container-wide relative z-10 flex h-20 items-center justify-between md:h-24">
        <Link to="/" className="flex items-center" aria-label="C3 Surgical Market — página inicial">
          <Logo className="h-11 md:h-14" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className="text-[0.95rem] font-semibold uppercase tracking-[0.08em] text-white/80 transition-colors hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-md bg-gold px-4 text-sm font-bold uppercase tracking-[0.06em] text-navy-950 transition-colors hover:bg-gold/90"
          >
            Fale Conosco
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-white lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="relative z-10 border-t border-white/10 bg-navy-950 px-5 pb-6 pt-2 lg:hidden"
        >
          <nav className="flex flex-col" aria-label="Navegação mobile">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="border-b border-white/5 py-3 text-[0.95rem] font-semibold uppercase tracking-[0.08em] text-white/80 transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-gold text-sm font-bold uppercase tracking-[0.06em] text-navy-950"
          >
            Fale Conosco
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <p className="mt-4 text-center text-xs text-silver/60">{siteConfig.whatsapp.display}</p>
        </div>
      )}
    </header>
  );
};

export default Header;
