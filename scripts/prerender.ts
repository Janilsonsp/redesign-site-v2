import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import { catalogCategories, catalogProducts } from "../src/data/catalog";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const toAbsolute = (value: string) => path.resolve(root, value);

const routesToPrerender = [
  "/",
  "/produtos",
  "/politica-de-privacidade",
  ...catalogCategories.map((category) => `/especialidades/${category.slug}`),
  ...catalogProducts.map((product) => `/produtos/${product.slug}`),
  "/404",
];

const template = fs.readFileSync(toAbsolute("dist/index.html"), "utf-8");
const { render } = await import(
  url.pathToFileURL(toAbsolute("dist/server/entry-server.js")).href
);

for (const route of routesToPrerender) {
  const result = render(route);
  const html = typeof result === "string" ? result : result.html;
  const head = typeof result === "string" ? "" : result.head;

  const document = template
    .replace("<!--app-head-->", head ?? "")
    .replace("<!--app-html-->", html);

  const relativePath = route === "/" ? "index.html" : `${route.replace(/^\//, "")}.html`;
  const filePath = toAbsolute(path.join("dist", relativePath));
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, document);
  console.log(`pre-rendered: ${relativePath}`);
}
