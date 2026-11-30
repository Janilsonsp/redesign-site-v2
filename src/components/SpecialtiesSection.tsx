import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { categories, products } from "@/data/products";

const representativeProducts: Record<string, string> = {
  ortopedia: "cimentos-subiton",
  artroscopia: "rapidlink",
  "cirurgia-geral": "quickclean",
  "regeneracao-ossea": "adinizer-smart-kit",
  traumatologia: "initial-a",
  "coluna-neuro": "kit-vertebroplastia",
  "tratamento-feridas": "cleanup",
  "controle-dor": "canulas-inovo",
};

const SpecialtiesSection = () => (
  <section id="especialidades" className="border-b border-border bg-paper py-20 md:py-28">
    <div className="container-wide">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow="Especialidades" title="Categorias de produtos" />
        <Link
          to="/produtos"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
        >
          Ver catálogo completo
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {categories.map((category, index) => {
          const product = products.find(
            (item) => item.id === representativeProducts[category.id],
          );
          const image = product?.images[0];

          return (
            <Link
              key={category.id}
              to={`/especialidades/${category.slug}`}
              className="group flex gap-5 rounded-md border border-border bg-white p-5 transition-colors hover:border-gold/50 hover:shadow-soft"
            >
              <div className="flex h-28 w-28 shrink-0 items-center justify-center border border-border bg-paper">
                {image && (
                  <img
                    src={image.src}
                    srcSet={image.srcSet}
                    sizes="112px"
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="product-image h-full w-full object-contain p-2"
                  />
                )}
              </div>

              <div className="min-w-0">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-gold">
                  0{index + 1}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-foreground">{category.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-primary">
                  Ver produtos
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);

export default SpecialtiesSection;
