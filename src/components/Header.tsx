import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-c3-transparent.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#sobre", label: "Sobre" },
    { href: "#produtos", label: "Produtos" },
    { href: "#diferenciais", label: "Diferenciais" },
    { href: "#contato", label: "Contato" },
  ];

  const whatsappLink = "https://wa.me/5511985109056?text=Olá! Gostaria de mais informações sobre os produtos da C3 Surgical Market.";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[hsl(210,70%,25%)] overflow-hidden">
      {/* Honeycomb Pattern Background */}
      <div className="absolute inset-0 opacity-35">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="honeycomb" width="60" height="104" patternUnits="userSpaceOnUse">
              {/* Row 1 - First hexagon */}
              <path 
                d="M30,2 L55,16 L55,44 L30,58 L5,44 L5,16 Z" 
                fill="none" 
                stroke="hsl(45, 85%, 55%)" 
                strokeWidth="2.5"
              />
              {/* Row 2 - Offset hexagon */}
              <path 
                d="M60,30 L85,44 L85,72 L60,86 L35,72 L35,44 Z" 
                fill="none" 
                stroke="hsl(45, 85%, 55%)" 
                strokeWidth="2.5"
              />
              {/* Row 2 - Left offset hexagon */}
              <path 
                d="M0,30 L25,44 L25,72 L0,86 L-25,72 L-25,44 Z" 
                fill="none" 
                stroke="hsl(45, 85%, 55%)" 
                strokeWidth="2.5"
              />
              {/* Row 3 - Bottom hexagon */}
              <path 
                d="M30,58 L55,72 L55,100 L30,114 L5,100 L5,72 Z" 
                fill="none" 
                stroke="hsl(45, 85%, 55%)" 
                strokeWidth="2.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#honeycomb)" />
        </svg>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex items-center justify-between h-24 md:h-28">
          {/* Logo */}
          <a href="#" className="flex items-center relative">
            <div className="absolute inset-0 -m-3 bg-white/5 blur-2xl rounded-full" aria-hidden="true" />
            <img 
              src={logo} 
              alt="C3 Surgical Market" 
              className="relative h-20 md:h-24 w-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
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
