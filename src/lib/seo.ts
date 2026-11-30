import { siteConfig } from "@/config/site";
import { getCategoryById, type Product } from "@/data/products";

export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined) || siteConfig.url;

export function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function videoJsonLd(product: Product) {
  if (!product.video) return null;

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: product.video.title,
    description: product.video.description ?? product.shortDescription,
    thumbnailUrl: [absoluteUrl(product.video.poster)],
    contentUrl: absoluteUrl(product.video.src),
    width: product.video.width,
    height: product.video.height,
  };
}

export function productJsonLd(product: Product) {
  const category = getCategoryById(product.category);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((image) => absoluteUrl(image.src)),
    category: category?.name,
    additionalProperty: product.specs.map((spec) => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}
