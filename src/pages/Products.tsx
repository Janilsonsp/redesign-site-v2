import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import Seo from "@/components/Seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import CtaBand from "@/components/CtaBand";
import { categories, products, type CategoryId } from "@/data/products";
import { trackCategoryFilter, trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("categoria") ?? "todos";
  const activeCategory =
    categories.find((category) => category.slug === categoryParam)?.id ?? ("all" as const);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.category === (activeCategory as CategoryId);
      const matchesQuery =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.shortDescription.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.indications.some((indication) => indication.toLowerCase().includes(term)) ||
        product.specs.some(
          (spec) =>
            spec.label.toLowerCase().includes(term) ||
            spec.value.toLowerCase().includes(term),
        ) ||
        product.benefits.some((benefit) => benefit.toLowerCase().includes(term)) ||
        Boolean(product.video?.title.toLowerCase().includes(term));

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  useEffect(() => {
    trackEvent("view_item_list", {
      item_list_name: "Catálogo",
      category: activeCategory,
      results: filtered.length,
    });
  }, [activeCategory, filtered.length]);

  const setCategory = (slug: string) => {
    const next = new URLSearchParams(searchParams);
    if (slug === "todos") {
      next.delete("categoria");
    } else {
      next.set("categoria", slug);
    }
    setSearchParams(next, { replace: true });
    trackCategoryFilter(slug);
  };

  return (
    <>
      <Seo
        title="Catálogo de produtos | C3 Surgical Market"
        description="Explore nosso portfólio completo de instrumentos e dispositivos médicos, desenvolvidos para oferecer precisão e segurança."
        path="/produtos"
      />

      <section className="border-b border-border bg-paper pt-28 md:pt-36">
        <div className="container-wide pb-12 pt-8 md:pb-16">
          <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Produtos" }]} />
          <div className="max-w-3xl">
            <p className="eyebrow">Catálogo de Produtos</p>
            <h1 className="mt-3 text-balance text-4xl font-semibold leading-tight text-foreground md:text-5xl">
              Equipamentos de alta tecnologia para sua prática cirúrgica
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Explore nosso portfólio completo de instrumentos e dispositivos médicos,
              desenvolvidos para oferecer precisão e segurança.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-10 md:py-14">
        <div className="container-wide">
          <div className="flex flex-col gap-5 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              <SlidersHorizontal className="mr-1 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setCategory("todos")}
                className={cn(
                  "shrink-0 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors",
                  activeCategory === "all"
                    ? "border-navy-950 bg-navy-950 text-white"
                    : "border-border bg-white text-muted-foreground hover:border-gold/50 hover:text-foreground",
                )}
              >
                Todos os Produtos
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setCategory(category.slug)}
                  className={cn(
                    "shrink-0 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors",
                    activeCategory === category.id
                      ? "border-navy-950 bg-navy-950 text-white"
                      : "border-border bg-white text-muted-foreground hover:border-gold/50 hover:text-foreground",
                  )}
                >
                  {category.shortName}
                </button>
              ))}
            </div>

            <label className="relative block w-full lg:max-w-xs">
              <span className="sr-only">Buscar produto</span>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar por produto ou aplicação"
                className="h-10 w-full rounded-md border border-border bg-white pl-9 pr-3 text-base text-foreground sm:text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
              />
            </label>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Exibindo{" "}
              <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "produto" : "produtos"}
              {activeCategory !== "all" && " nesta categoria"}
            </p>
            {activeCategory !== "all" && (
              <p className="hidden font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground sm:block">
                {categories.find((category) => category.id === activeCategory)?.name}
              </p>
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product, index) => (
                <ProductCard key={product.id} product={product} priority={index < 4} />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-lg border border-border bg-paper p-10 text-center">
              <p className="text-base font-semibold text-foreground">Nenhum produto encontrado.</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Tente outro termo ou fale com o time comercial para encontrar a solução.
              </p>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default Products;
