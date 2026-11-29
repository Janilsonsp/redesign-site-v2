import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Seo from "@/components/Seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import CtaBand from "@/components/CtaBand";
import NotFound from "@/pages/NotFound";
import { getCategory, getProductsByCategory } from "@/data/products";
import { breadcrumbJsonLd } from "@/lib/seo";
import { trackEvent } from "@/lib/analytics";

const Category = () => {
  const { slug = "" } = useParams();
  const category = getCategory(slug);
  const categoryProducts = category ? getProductsByCategory(category.id) : [];

  useEffect(() => {
    if (!category) return;
    trackEvent("view_item_list", {
      item_list_name: category.name,
      category: category.id,
      results: categoryProducts.length,
    });
  }, [category, categoryProducts.length]);

  if (!category) {
    return <NotFound />;
  }

  return (
    <>
      <Seo
        title={`${category.name} | C3 Surgical Market`}
        description={category.description}
        path={`/especialidades/${category.slug}`}
        jsonLd={breadcrumbJsonLd([
          { name: "Início", href: "/" },
          { name: "Produtos", href: "/produtos" },
          { name: category.name, href: `/especialidades/${category.slug}` },
        ])}
      />

      <section className="border-b border-border bg-paper pt-24 md:pt-32">
        <div className="container-wide pb-12 pt-8 md:pb-16">
          <Breadcrumbs
            items={[
              { label: "Início", href: "/" },
              { label: "Produtos", href: "/produtos" },
              { label: category.name },
            ]}
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">
            <div>
              <p className="eyebrow">Especialidade</p>
              <h1 className="mt-3 text-balance text-4xl font-semibold leading-tight text-foreground md:text-5xl">
                {category.name}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {category.description}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-white p-5">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
                Nesta linha
              </p>
              <p className="mt-2 text-3xl font-semibold text-foreground">
                {categoryProducts.length}
              </p>
              <p className="text-sm text-muted-foreground">
                {categoryProducts.length === 1 ? "produto disponível" : "produtos disponíveis"}
              </p>
              <Link
                to="/produtos"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                Ver catálogo completo
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="container-wide">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categoryProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index < 4} />
            ))}
          </div>
          <p className="mt-8 text-center font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
            Imagens ilustrativas dos produtos
          </p>
        </div>
      </section>

      <CtaBand
        title={`Precisa de ajuda com ${category.shortName.toLowerCase()}?`}
        description="Fale com o time comercial para comparar opções e solicitar um orçamento."
      />
    </>
  );
};

export default Category;
