import { lazy, Suspense, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Check, FileText, Maximize2, MessageCircle, X } from "lucide-react";
import Seo from "@/components/Seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import QuoteForm from "@/components/QuoteForm";
const TechnicalSheetDialog = lazy(() => import("@/components/TechnicalSheetDialog"));
import NotFound from "@/pages/NotFound";
import {
  getCategoryById,
  getProduct,
  getRelatedProducts,
} from "@/data/products";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/seo";
import { trackProductView } from "@/lib/analytics";
import { productWhatsappLink, siteConfig } from "@/config/site";

const ProductDetail = () => {
  const { slug = "" } = useParams();
  const product = getProduct(slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    setSelectedImage(0);
    setLightboxOpen(false);
    setSheetOpen(false);
  }, [slug]);

  useEffect(() => {
    if (product) {
      trackProductView(product);
    }
  }, [product]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  if (!product) {
    return <NotFound />;
  }

  const category = getCategoryById(product.category);
  const related = getRelatedProducts(product);
  const activeImage = product.images[selectedImage] ?? product.images[0];
  const breadcrumbItems = [
    { name: "Início", href: "/" },
    { name: "Produtos", href: "/produtos" },
    ...(category
      ? [{ name: category.name, href: `/especialidades/${category.slug}` }]
      : []),
    { name: product.name, href: `/produtos/${product.slug}` },
  ];

  return (
    <>
      <Seo
        title={`${product.name} | C3 Surgical Market`}
        description={product.shortDescription}
        path={`/produtos/${product.slug}`}
        type="article"
        jsonLd={[productJsonLd(product), breadcrumbJsonLd(breadcrumbItems)]}
      />

      <section className="border-b border-border bg-paper pt-24 md:pt-32">
        <div className="container-wide pb-12 pt-8 md:pb-16">
          <Breadcrumbs
            items={[
              { label: "Início", href: "/" },
              { label: "Produtos", href: "/produtos" },
              ...(category
                ? [{ label: category.shortName, href: `/especialidades/${category.slug}` }]
                : []),
              { label: product.name },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <div className="group relative overflow-hidden rounded-lg border border-border bg-white shadow-soft">
                <div className="relative aspect-[4/3]">
                  <img
                    src={activeImage.src}
                    srcSet={activeImage.srcSet}
                    sizes="(min-width: 1024px) 620px, 100vw"
                    alt={activeImage.alt}
                    width={activeImage.width}
                    height={activeImage.height}
                    loading="eager"
                    decoding="async"
                    className="product-image h-full w-full object-contain p-8 md:p-12"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-white/90 text-foreground transition-colors hover:border-gold hover:text-gold"
                    aria-label="Ampliar imagem do produto"
                  >
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {product.images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={`${image.src}-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(index)}
                      className={`overflow-hidden rounded-md border bg-white p-2 transition-colors ${
                        index === selectedImage
                          ? "border-gold"
                          : "border-border hover:border-gold/50"
                      }`}
                      aria-label={`Ver imagem ${index + 1} de ${product.name}`}
                      aria-pressed={index === selectedImage}
                    >
                      <img
                        src={image.src}
                        alt=""
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        className="product-image aspect-square h-full w-full object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}

              <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
                Imagens ilustrativas do produto
              </p>
            </div>

            <div>
              {category && (
                <Link
                  to={`/especialidades/${category.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-white px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-gold/50 hover:text-foreground"
                >
                  {category.name}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              )}

              <h1 className="mt-4 text-balance text-3xl font-semibold leading-tight text-foreground md:text-4xl">
                {product.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {product.shortDescription}
              </p>

              <ul className="mt-6 space-y-2.5">
                {product.benefits.slice(0, 4).map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={productWhatsappLink(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#20BA5A]"
                >
                  <MessageCircle className="h-4 w-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  Solicitar orçamento
                </a>
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-border bg-white px-5 text-sm font-semibold text-foreground transition-colors hover:border-gold/50 hover:bg-paper"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Mostrar ficha técnica
                </button>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Atendimento comercial: {siteConfig.whatsapp.display}. Consulte
                disponibilidade e condições.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container-wide grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">Sobre o produto</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {product.description}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-foreground">Indicações</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {product.indications.map((indication) => (
                  <li
                    key={indication}
                    className="flex items-start gap-2 rounded-md border border-border bg-paper px-3 py-2.5 text-sm text-foreground"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    {indication}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-foreground">Especificações</h2>
              <dl className="mt-4 divide-y divide-border border-y border-border">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="grid gap-1 py-3 sm:grid-cols-[0.8fr_1.2fr]">
                    <dt className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
                      {spec.label}
                    </dt>
                    <dd className="text-sm text-foreground">{spec.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Especificações sujeitas a confirmação. Consulte o time comercial para
                detalhes de apresentação, medidas e disponibilidade.
              </p>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-lg border border-border bg-paper p-6">
              <p className="eyebrow">Orçamento</p>
              <h2 className="mt-2 text-xl font-semibold text-foreground">
                Receba uma proposta para este produto.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                O formulário abre o WhatsApp comercial com o produto já selecionado.
              </p>
              <QuoteForm defaultProduct={product.slug} compact className="mt-5" />
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-paper py-14 md:py-20">
          <div className="container-wide">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Produtos relacionados</p>
                <h2 className="mt-2 text-2xl font-semibold text-foreground">
                  Outras opções em {category?.shortName.toLowerCase() ?? "portfólio"}.
                </h2>
              </div>
              <Link
                to="/produtos"
                className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-primary sm:inline-flex"
              >
                Ver catálogo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {sheetOpen && (
        <Suspense fallback={null}>
          <TechnicalSheetDialog product={product} open={sheetOpen} onOpenChange={setSheetOpen} />
        </Suspense>
      )}

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Imagem ampliada de ${product.name}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/95 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-white transition-colors hover:bg-white/10"
            aria-label="Fechar imagem ampliada"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            className="max-h-[85vh] max-w-[92vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};

export default ProductDetail;
