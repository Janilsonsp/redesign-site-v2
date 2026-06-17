import { useState } from "react";
import { ArrowRight, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import ProductLightbox from "./ProductLightbox";

interface ProductCardProps {
  name: string;
  description: string;
  indication: string;
  images: string[];
  whatsappLink: string;
}

const ProductCard = ({
  name,
  description,
  indication,
  images,
  whatsappLink,
}: ProductCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <div className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-hover transition-all duration-500 h-full flex flex-col">
        {/* Image Gallery */}
        <div
          className="relative h-56 sm:h-64 bg-muted/30 overflow-hidden cursor-pointer flex-shrink-0"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => setIsLightboxOpen(true)}
        >
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <img
              src={images[currentImageIndex]}
              alt={name}
              className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Zoom overlay */}
          <div
            className={`absolute inset-0 bg-foreground/10 flex items-center justify-center transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="bg-background/95 rounded-full p-3 shadow-lg">
              <ZoomIn className="w-5 h-5 text-primary" />
            </div>
          </div>

          {/* Navigation arrows */}
          {images.length > 1 && isHovered && (
            <>
              <button
                type="button"
                aria-label="Anterior"
                onClick={handlePrevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background rounded-full p-1.5 shadow-md transition-all"
              >
                <ChevronLeft className="w-4 h-4 text-foreground" />
              </button>
              <button
                type="button"
                aria-label="Próximo"
                onClick={handleNextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background rounded-full p-1.5 shadow-md transition-all"
              >
                <ChevronRight className="w-4 h-4 text-foreground" />
              </button>
            </>
          )}

          {/* Image indicators */}
          {images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Ver imagem ${idx + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(idx);
                  }}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentImageIndex
                      ? "bg-primary w-4"
                      : "bg-foreground/30 hover:bg-foreground/50"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          <div className="flex-grow">
            <TooltipProvider>
              <Tooltip delayDuration={300}>
                <TooltipTrigger asChild>
                  <h3 className="font-bold text-foreground text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors min-h-[3.5rem] cursor-default">
                    {name}
                  </h3>
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-xs">
                  <p className="text-sm">{name}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            <TooltipProvider>
              <Tooltip delayDuration={300}>
                <TooltipTrigger asChild>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 min-h-[4rem] cursor-default">
                    {description}
                  </p>
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-sm">
                  <p className="text-sm">{description}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>

          {/* Indication */}
          <TooltipProvider>
            <Tooltip delayDuration={300}>
              <TooltipTrigger asChild>
                <div className="bg-primary/5 border border-primary/10 rounded-xl p-3 mt-4 cursor-default">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                    Indicação
                  </span>
                  <p className="text-sm text-foreground mt-1 line-clamp-2">{indication}</p>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-xs">
                <p className="text-sm">{indication}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/* CTA */}
          <a
            href={`${whatsappLink} Produto: ${name}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-4"
          >
            <Button className="w-full bg-gradient-hero hover:opacity-90 transition-opacity gap-2 group/btn">
              Solicitar orçamento
              <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
            </Button>
          </a>
        </div>
      </div>

      <ProductLightbox
        images={images}
        productName={name}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        initialIndex={currentImageIndex}
      />
    </>
  );
};

export default ProductCard;
