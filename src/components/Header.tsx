import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-colmeia.jpeg";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#sobre", label: "Sobre" },
    { href: "#produtos", label: "Produtos" },
    { href: "#diferenciais", label: "Diferenciais" },
    { href: "#contato", label: "Contato" },
  ];

  const whatsappLink = "https://wa.me/5511996420960?text=Olá! Gostaria de mais informações sobre os produtos da C3 Surgical Market.";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[hsl(210,70%,25%)] overflow-hidden">
      {/* Honeycomb Pattern Background */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="honeycomb" x="0" y="0" width="28" height="48.5" patternUnits="userSpaceOnUse">
              <polygon 
                points="14,2 26,10 26,26 14,34 2,26 2,10" 
                fill="none" 
                stroke="hsl(45, 85%, 55%)" 
                strokeWidth="1.5"
              />
              <polygon 
                points="14,34 26,42 26,58 14,66 2,58 2,42" 
                fill="none" 
                stroke="hsl(45, 85%, 55%)" 
                strokeWidth="1.5"
              />
              <polygon 
                points="28,18 40,26 40,42 28,50 16,42 16,26" 
                fill="none" 
                stroke="hsl(45, 85%, 55%)" 
                strokeWidth="1.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#honeycomb)" />
        </svg>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex items-center justify-between h-24 md:h-28">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <img 
              src={logo} 
              alt="C3 Surgical Market" 
              className="h-20 md:h-24 w-auto rounded-md shadow-lg"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-[hsl(45,85%,55%)] transition-colors font-semibold text-base tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button className="bg-[hsl(45,85%,55%)] hover:bg-[hsl(45,85%,45%)] text-[hsl(210,70%,20%)] font-bold transition-all gap-2 shadow-lg">
                <Phone className="w-4 h-4" />
                Fale Conosco
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20 animate-fade-in">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/90 hover:text-[hsl(45,85%,55%)] transition-colors font-semibold py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-[hsl(45,85%,55%)] hover:bg-[hsl(45,85%,45%)] text-[hsl(210,70%,20%)] font-bold transition-all gap-2 mt-2">
                  <Phone className="w-4 h-4" />
                  Fale Conosco
                </Button>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
