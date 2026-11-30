import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HoneycombPattern from "@/components/brand/HoneycombPattern";
import { products } from "@/data/products";
import { whatsappLink } from "@/config/site";

const HeroSection = () => {
  const main = products.find((product) => product.id === "rapidlink");
  const adinizer = products.find((product) => product.id === "adinizer-smart-kit");
  const initialA = products.find((product) => product.id === "initial-a");

  if (!main || !adinizer || !initialA) return null;

  const mainImage = main.images[0];

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-navy-950 pt-28 text-white md:pt-36">
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/images/medical/surgical-team-1600.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/95 to-navy-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/35" />
        <HoneycombPattern className="absolute inset-y-0 right-0 h-full w-full" opacity={0.1} />
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      <div className="container-wide relative z-10 grid items-center gap-14 pb-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:pb-24">
        <div className="max-w-2xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.18em] text-gold">
              Tecnologia Cirúrgica de Alta Performance
            </p>
          </div>

          <h1 className="text-balance text-5xl font-semibold leading-[0.98] text-white md:text-6xl lg:text-7xl">
            Precisão que <span className="text-gold">transforma</span> cada cirurgia.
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
              <span className="font-mono text-[0.6rem] leading-5 text-gold">01</span>
              <p className="font-mono text-[0.65rem] uppercase leading-5 tracking-[0.12em] text-silver/60">
                Atendimento nacional
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="font-mono text-[0.6rem] leading-5 text-gold">02</span>
              <p className="font-mono text-[0.65rem] uppercase leading-5 tracking-[0.12em] text-silver/60">
                Atendimento consultivo
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="font-mono text-[0.6rem] leading-5 text-gold">03</span>
              <p className="font-mono text-[0.65rem] uppercase leading-5 tracking-[0.12em] text-silver/60">
                Suporte técnico especializado
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 top-8 hidden h-24 w-px bg-gradient-to-b from-gold/60 to-transparent lg:block" />

          <Link
            to={`/produtos/${main.slug}`}
            className="group relative block overflow-hidden rounded-md border border-border bg-white p-5 shadow-soft transition-colors hover:border-gold/50 sm:p-6"
          >
            <span className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l border-t border-gold/70" aria-hidden="true" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r border-gold/70" aria-hidden="true" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-primary">
                  Artroscopia
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">
                  RapidLink® Meniscal Repair
                </p>
              </div>
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                All-inside
              </span>
            </div>

            <div className="relative mt-4 aspect-[5/3]">
              <img
                src={mainImage.src}
                srcSet={mainImage.srcSet}
                sizes="(min-width: 1024px) 520px, 90vw"
                alt={mainImage.alt}
                width={mainImage.width}
                height={mainImage.height}
                loading="eager"
                decoding="async"
                className="product-image h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.015] md:p-5"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-border pt-4">
              {main.specs.slice(0, 3).map((spec) => (
                <div key={spec.label}>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-muted-foreground">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-foreground">{spec.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted-foreground">
                Imagens ilustrativas
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                Ver produto
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <div className="mt-3 grid grid-cols-2 gap-3">
            {[adinizer, initialA].map((product) => {
              const image = product.images[0];

              return (
                <Link
                  key={product.id}
                  to={`/produtos/${product.slug}`}
                  className="group flex items-center gap-3 rounded-md border border-border bg-white p-3 transition-colors hover:border-gold/50"
                >
                  <div className="flex h-12 w-14 shrink-0 items-center justify-center bg-paper">
                    <img
                      src={image.src}
                      srcSet={image.srcSet}
                      sizes="56px"
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      decoding="async"
                      className="product-image h-full w-full object-contain p-1"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-foreground">
                      {product.id === "adinizer-smart-kit" ? "Adinizer" : "Initial A"}
                    </p>
                    <p className="mt-0.5 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted-foreground">
                      {product.id === "adinizer-smart-kit"
                        ? "Micronização de gordura"
                        : "Kit fíbula"}
                    </p>
                  </div>
                  <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-muted-foreground transition-colors group-hover:text-gold" aria-hidden="true" />
                </Link>
              );
            })}
          </div>

          <p className="mt-3 text-right font-mono text-[0.58rem] uppercase tracking-[0.12em] text-silver/40">
            Imagem ilustrativa de ambiente cirúrgico
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
