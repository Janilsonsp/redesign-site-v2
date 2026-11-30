import { describe, expect, it } from "vitest";
import {
  catalogCategories,
  catalogProducts,
  getCatalogCategory,
  getProductsByCategory,
} from "@/data/catalog";
import { products } from "@/data/products";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/seo";

describe("catálogo", () => {
  it("tem categorias e produtos", () => {
    expect(catalogCategories.length).toBeGreaterThanOrEqual(8);
    expect(catalogProducts.length).toBeGreaterThanOrEqual(69);
  });

  it("não expõe nomes de fornecedores ou importadores", () => {
    const text = catalogProducts
      .map((product) => `${product.name} ${product.description} ${product.shortDescription}`)
      .join(" ")
      .toLowerCase();
    expect(text).not.toContain("dafa");
    expect(text).not.toContain("volmed");
    expect(text).not.toContain("setfree");
  });

  it("não mantém os produtos descontinuados no catálogo", () => {
    const slugs = catalogProducts.map((product) => product.slug);
    expect(slugs).not.toContain("easyust-sistema-ultrassonico");
    expect(slugs).not.toContain("easyendot-grampeador-universal");
    expect(slugs).not.toContain("easycs-grampeador-circular");
    expect(slugs).not.toContain("easylc-grampeador-linear-cortante");
    expect(slugs).not.toContain("trocater-articulado");
    expect(slugs).not.toContain("canula-rosqueada-tracport");
    expect(slugs).not.toContain("easypass-frog");
    expect(slugs).not.toContain("easypass-multifire");
  });

  it("associa o vídeo aos produtos RapidLink e TwinAccord", () => {
    const rapidlink = catalogProducts.find(
      (product) => product.slug === "rapidlink-sistema-reparo-meniscal",
    );
    const twinaccord = catalogProducts.find(
      (product) => product.slug === "twinaccord-empurrador-cortador-sutura",
    );
    expect(rapidlink?.video?.src).toBe("/video/rapidlink-meniscal-repair.mp4");
    expect(rapidlink?.video?.poster).toContain("rapidlink-sistema-reparo-meniscal");
    expect(twinaccord?.video?.src).toBe("/video/rapidlink-meniscal-repair.mp4");
    expect(twinaccord?.video?.poster).toContain("twinaccord-empurrador-cortador-sutura");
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

  it("inclui imagens e especificações", () => {
    for (const product of catalogProducts) {
      expect(product.imageKeys.length).toBeGreaterThan(0);
      expect(Array.isArray(product.benefits)).toBe(true);
      expect(product.specs.length).toBeGreaterThan(0);
    }
  });

  it("resolve imagens para o front-end", () => {
    for (const product of products) {
      expect(product.images.length).toBe(product.imageKeys.length);
      for (const image of product.images) {
        expect(image.src).toMatch(/^\/images\/products\/.+\.webp(\?v=.+)?$/);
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

  it("gera breadcrumb", () => {
    const breadcrumb = breadcrumbJsonLd([{ name: "Início", href: "/" }]);
    expect(breadcrumb["@type"]).toBe("BreadcrumbList");
  });
});
