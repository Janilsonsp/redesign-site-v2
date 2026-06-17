// Auto-generates public/sitemap.xml and public/robots.txt.
// Runs before `vite dev` and `vite build` via predev/prebuild hooks.

import { writeFileSync } from "fs";
import { resolve } from "path";

const BASE_URL = "https://c3surgicalmarket.com.br";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const today = new Date().toISOString().split("T")[0];

const entries: SitemapEntry[] = [
  { path: "/", lastmod: today, changefreq: "weekly", priority: "1.0" },
];

function generateSitemap(entries: SitemapEntry[]) {
  const urls = entries.map((e) =>
    [
      `  <url>`,
      `    <loc>${BASE_URL}${e.path}</loc>`,
      e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
      e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
      e.priority ? `    <priority>${e.priority}</priority>` : null,
      `  </url>`,
    ]
      .filter(Boolean)
      .join("\n"),
  );

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls,
    `</urlset>`,
    ``,
  ].join("\n");
}

function generateRobots() {
  return [
    `User-agent: Googlebot`,
    `Allow: /`,
    ``,
    `User-agent: Bingbot`,
    `Allow: /`,
    ``,
    `User-agent: Twitterbot`,
    `Allow: /`,
    ``,
    `User-agent: facebookexternalhit`,
    `Allow: /`,
    ``,
    `User-agent: *`,
    `Allow: /`,
    ``,
    `Sitemap: ${BASE_URL}/sitemap.xml`,
    ``,
  ].join("\n");
}

writeFileSync(resolve("public/sitemap.xml"), generateSitemap(entries));
writeFileSync(resolve("public/robots.txt"), generateRobots());
console.log(`✓ sitemap.xml (${entries.length} entries) and robots.txt generated`);
