import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/data/products";

const FeaturedProducts = () => {
  const featured = getFeaturedProducts().slice(0, 4);

  return (
    <section className="border-b border-border bg-white py-20 md:py-28">
      <div className="container-wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Catálogo de Produtos"
            title="Equipamentos de alta tecnologia para sua prática cirúrgica"
            lead="Explore nosso portfólio completo de instrumentos e dispositivos médicos certificados, desenvolvidos para oferecer precisão e segurança."
          />
          <Link
            to="/produtos"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            Ver todos os produtos
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 2} />
          ))}
        </div>

        <p className="mt-8 text-center font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
          Imagens ilustrativas dos produtos
        </p>
      </div>
    </section>
  );
};

export default FeaturedProducts;
