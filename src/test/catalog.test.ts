import { describe, expect, it } from "vitest";
import {
  catalogCategories,
  catalogProducts,
  getCatalogCategory,
  getProductsByCategory,
} from "@/data/catalog";
import { products } from "@/data/products";
import { faqItems } from "@/data/faq";
import { breadcrumbJsonLd, faqJsonLd, productJsonLd } from "@/lib/seo";

describe("catálogo", () => {
  it("tem categorias e produtos", () => {
    expect(catalogCategories.length).toBeGreaterThan(0);
    expect(catalogProducts.length).toBeGreaterThanOrEqual(18);
  });

  it("usa slugs únicos", () => {
    const slugs = catalogProducts.map((product) => product.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("associa cada produto a uma categoria existente", () => {
    for (const product of catalogProducts) {
      expect(catalogCategories.some((category) => category.id === product.category)).toBe(true);
    }
  });

  it("inclui imagens, benefícios e especificações", () => {
    for (const product of catalogProducts) {
      expect(product.imageKeys.length).toBeGreaterThan(0);
      expect(product.benefits.length).toBeGreaterThan(0);
      expect(product.specs.length).toBeGreaterThan(0);
    }
  });

  it("resolve imagens para o front-end", () => {
    for (const product of products) {
      expect(product.images.length).toBe(product.imageKeys.length);
      for (const image of product.images) {
        expect(image.src).toMatch(/^\/images\/products\/.+\.webp$/);
        expect(image.srcSet).toContain("400w");
        expect(image.alt.length).toBeGreaterThan(0);
      }
    }
  });

  it("filtra produtos por categoria", () => {
    for (const category of catalogCategories) {
      const filtered = getProductsByCategory(category.id);
      expect(filtered.every((product) => product.category === category.id)).toBe(true);
    }
  });

  it("resolve categoria por slug", () => {
    expect(getCatalogCategory("artroscopia")?.name).toBe("Artroscopia");
    expect(getCatalogCategory("inexistente")).toBeUndefined();
  });
});

describe("SEO", () => {
  it("gera JSON-LD de produto", () => {
    const product = products[0];
    const jsonLd = productJsonLd(product);
    expect(jsonLd["@type"]).toBe("Product");
    expect(jsonLd.name).toBe(product.name);
    expect(jsonLd.image.length).toBeGreaterThan(0);
  });

  it("gera breadcrumb e FAQ", () => {
    const breadcrumb = breadcrumbJsonLd([{ name: "Início", href: "/" }]);
    expect(breadcrumb["@type"]).toBe("BreadcrumbList");

    const faq = faqJsonLd(faqItems);
    expect(faq["@type"]).toBe("FAQPage");
    expect(faq.mainEntity.length).toBe(faqItems.length);
  });
});
