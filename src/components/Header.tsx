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
      <div className="absolute inset-0 opacity-40">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="honeycomb" width="56" height="100" patternUnits="userSpaceOnUse" patternTransform="scale(0.5)">
              {/* First hexagon */}
              <path 
                d="M28,2 L50,16 L50,44 L28,58 L6,44 L6,16 Z" 
                fill="none" 
                stroke="hsl(45, 85%, 55%)" 
                strokeWidth="2"
              />
              {/* Second hexagon (offset) */}
              <path 
                d="M28,58 L50,72 L50,100 L28,114 L6,100 L6,72 Z" 
                fill="none" 
                stroke="hsl(45, 85%, 55%)" 
                strokeWidth="2"
              />
              {/* Third hexagon (right side offset) */}
              <path 
                d="M56,30 L78,44 L78,72 L56,86 L34,72 L34,44 Z" 
                fill="none" 
                stroke="hsl(45, 85%, 55%)" 
                strokeWidth="2"
              />
              {/* Fourth hexagon (connects pattern) */}
              <path 
                d="M0,30 L22,44 L22,72 L0,86 L-22,72 L-22,44 Z" 
                fill="none" 
                stroke="hsl(45, 85%, 55%)" 
                strokeWidth="2"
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
