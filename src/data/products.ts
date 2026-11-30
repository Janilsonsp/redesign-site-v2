import {
  catalogCategories,
  catalogProducts,
  getCatalogCategory,
  getCatalogProduct,
  type CatalogCategory,
  type CatalogProduct,
  type CategoryId,
  type ProductVideo,
  type Spec,
} from "./catalog";

export type { CatalogCategory, CatalogProduct, CategoryId, ProductVideo, Spec };

export interface ProductImage {
  src: string;
  srcSet: string;
  alt: string;
  width: number;
  height: number;
}

export interface Product extends CatalogProduct {
  images: ProductImage[];
}

const WIDTHS = [400, 800, 1200];
const ASSET_VERSION = "20261130e";

function productImageUrl(path: string) {
  return `${path}?v=${ASSET_VERSION}`;
}

function buildImage(key: string, alt: string): ProductImage {
  return {
    src: productImageUrl(`/images/products/${key}-1200.webp`),
    srcSet: WIDTHS.map(
      (width) => `${productImageUrl(`/images/products/${key}-${width}.webp`)} ${width}w`,
    ).join(", "),
    alt,
    width: 1200,
    height: 900,
  };
}

export const products: Product[] = catalogProducts.map((product) => ({
  ...product,
  images: product.imageKeys.map((key, index) =>
    buildImage(key, `${product.name} — imagem ${index + 1}`),
  ),
}));

export const categories: CatalogCategory[] = catalogCategories;

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getCategory(slug: string): CatalogCategory | undefined {
  return getCatalogCategory(slug);
}

export function getCategoryById(id: CategoryId): CatalogCategory | undefined {
  return catalogCategories.find((category) => category.id === id);
}

export function getProductsByCategory(categoryId: CategoryId): Product[] {
  return products.filter((product) => product.category === categoryId);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, limit);
}

export { getCatalogProduct, getCatalogCategory };
