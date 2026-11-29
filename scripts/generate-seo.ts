// Auto-generates public/sitemap.xml and public/robots.txt.
// Runs before `vite dev` and `vite build` via predev/prebuild hooks.

import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { catalogCategories, catalogProducts } from "../src/data/catalog";
import { siteConfig } from "../src/config/site";

const BASE_URL =
  process.env.VITE_SITE_URL?.replace(/\/$/, "") || siteConfig.url.replace(/\/$/, "");
const allowIndexing = process.env.VITE_ALLOW_INDEXING !== "false";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const today = new Date().toISOString().split("T")[0];

const entries: SitemapEntry[] = [
  { path: "/", lastmod: today, changefreq: "weekly", priority: "1.0" },
  { path: "/produtos", lastmod: today, changefreq: "weekly", priority: "0.9" },
  ...catalogCategories.map((category) => ({
    path: `/especialidades/${category.slug}`,
    lastmod: today,
    changefreq: "monthly" as const,
    priority: "0.8",
  })),
  ...catalogProducts.map((product) => ({
    path: `/produtos/${product.slug}`,
    lastmod: today,
    changefreq: "monthly" as const,
    priority: "0.8",
  })),
  {
    path: "/politica-de-privacidade",
    lastmod: today,
    changefreq: "yearly" as const,
    priority: "0.2",
  },
];

function generateSitemap(items: SitemapEntry[]) {
  const urls = items.map((entry) =>
    [
      "  <url>",
      `    <loc>${BASE_URL}${entry.path}</loc>`,
      entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : null,
      entry.changefreq ? `    <changefreq>${entry.changefreq}</changefreq>` : null,
      entry.priority ? `    <priority>${entry.priority}</priority>` : null,
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

function generateRobots() {
  if (!allowIndexing) {
    return ["User-agent: *", "Disallow: /", ""].join("\n");
  }

  return [
    "User-agent: Googlebot",
    "Allow: /",
    "",
    "User-agent: Bingbot",
    "Allow: /",
    "",
    "User-agent: Twitterbot",
    "Allow: /",
    "",
    "User-agent: facebookexternalhit",
    "Allow: /",
    "",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    `Sitemap: ${BASE_URL}/sitemap.xml`,
    "",
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
writeFileSync(resolve("public/robots.txt"), generateRobots());
console.log(`sitemap.xml (${entries.length} entries) and robots.txt generated`);
