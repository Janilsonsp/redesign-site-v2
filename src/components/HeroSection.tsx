import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Award, ShieldCheck, Sparkles } from "lucide-react";
import HoneycombPattern from "@/components/brand/HoneycombPattern";
import { products } from "@/data/products";
import { whatsappLink } from "@/config/site";

const heroProductIds = ["easyust", "easyendot", "easypass-dupla-sutura"];

const HeroSection = () => {
  const heroProducts = heroProductIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  return (
    <section className="relative overflow-hidden bg-navy-950 pt-24 text-white md:pt-32">
      <div className="absolute inset-0" aria-hidden="true">
        <HoneycombPattern className="absolute inset-0 h-full w-full" opacity={0.08} />
        <div className="absolute inset-0 grid-lines opacity-60" />
        <div className="absolute bottom-0 left-1/4 h-px w-1/2 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      </div>

      <div className="container-wide relative z-10 grid items-center gap-14 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24">
        <div className="max-w-2xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <p className="eyebrow-light">Tecnologia Cirúrgica de Alta Performance</p>
          </div>

          <h1 className="text-balance text-4xl font-semibold leading-[1.05] md:text-5xl lg:text-6xl">
            Precisão que <span className="italic font-light text-gold">transforma</span> cada
            cirurgia.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-silver/70 md:text-lg">
            Distribuímos soluções cirúrgicas de ponta para hospitais, clínicas e
            profissionais que não aceitam menos do que excelência em cada procedimento.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gold px-6 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold/90"
            >
              Fale com um especialista
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              to="/produtos"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10"
            >
              Explorar catálogo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <p className="text-sm leading-snug text-silver/75">Registro ANVISA</p>
            </div>
            <div className="flex items-start gap-2.5">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <p className="text-sm leading-snug text-silver/75">ISO 13485</p>
            </div>
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <p className="text-sm leading-snug text-silver/75">Atendimento nacional</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-6 top-8 hidden h-24 w-px bg-gradient-to-b from-gold/60 to-transparent lg:block" />
          <div className="grid grid-cols-2 gap-4">
            {heroProducts.map((product, index) => {
              if (!product) return null;
              const image = product.images[0];
              const isLarge = index === 0;

              return (
                <div
                  key={product.id}
                  className={`group relative overflow-hidden rounded-lg border border-white/10 bg-white shadow-lift ${
                    isLarge ? "col-span-2" : ""
                  }`}
                >
                  <div className={`relative ${isLarge ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
                    <img
                      src={image.src}
                      srcSet={image.srcSet}
                      sizes={isLarge ? "(min-width: 1024px) 520px, 90vw" : "(min-width: 1024px) 250px, 45vw"}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      loading={isLarge ? "eager" : "lazy"}
                      decoding="async"
                      className="product-image h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-[1.02] md:p-8"
                    />
                    <span className="absolute left-3 top-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
                      0{index + 1} / {product.id === "easyust" ? "Energia" : product.id === "easyendot" ? "Grampeamento" : "Artroscopia"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-border px-4 py-3">
                    <p className="min-w-0 text-xs font-semibold text-foreground">{product.name}</p>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-right font-mono text-[0.62rem] uppercase tracking-[0.14em] text-silver/40">
            Imagens ilustrativas do portfólio
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
