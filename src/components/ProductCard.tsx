import { Link } from "react-router-dom";
import { ArrowUpRight, PlayCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { getCategoryById } from "@/data/products";
import { trackProductSelect } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

const ProductCard = ({ product, priority = false, className }: ProductCardProps) => {
  const category = getCategoryById(product.category);
  const image = product.images[0];

  return (
    <Link
      to={`/produtos/${product.slug}`}
      onClick={() => trackProductSelect(product)}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-white">
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 100vw"
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="product-image h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {category && (
          <span className="absolute left-3 top-3 rounded-sm border border-border bg-white/90 px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
            {category.shortName}
          </span>
        )}
        {product.video && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-sm border border-navy-950/10 bg-navy-950 px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-white">
            <PlayCircle className="h-3 w-3" aria-hidden="true" />
            Vídeo
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
          {product.name}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {product.shortDescription}
        </p>

        <p className="mt-3 line-clamp-2 text-xs leading-snug text-muted-foreground">
          <span className="font-semibold text-foreground">Indicação:</span>{" "}
          {product.indications[0]}
        </p>

        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
            Ver detalhes
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-foreground transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-navy-950">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
