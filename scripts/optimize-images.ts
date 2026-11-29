import { existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import sharp from "sharp";

const root = resolve(".");
const productSources: Record<string, string> = {
  "easyus-ultrassonico": "src/assets/products/easyus-ultrassonico.jpg",
  "easyus-tesoura": "src/assets/products/easyus-tesoura.png",
  "easyendo-grampeador": "src/assets/products/easyendo-grampeador.png",
  "easycs-grampeador-circular": "src/assets/products/easycs-grampeador-circular.jpg",
  "easylc-linear-cutter": "src/assets/products/easylc-linear-cutter.jpg",
  "trocater-articulado": "src/assets/products/trocater-articulado.png",
  "broca-retrograda": "src/assets/products/broca-retrograda.png",
  "canula-silicone-tracport": "src/assets/products/canula-silicone-tracport.png",
  "canula-rosqueada-tracport": "src/assets/products/canula-rosqueada-tracport.png",
  "canulas-tracport": "src/assets/products/canulas-tracport.jpg",
  "easypass-dupla-sutura": "src/assets/products/easypass-dupla-sutura.png",
  "easypass-joelho": "src/assets/products/easypass-joelho.jpg",
  "easypass-joelho-menisco": "src/assets/products/easypass-joelho-menisco.png",
  "easypass-frog": "src/assets/products/easypass-frog.jpg",
  "easypass-multifire": "src/assets/products/easypass-multifire.jpg",
  "cimentos-subiton": "src/assets/products/cimentos-subiton.png",
  "cimento-joelho": "src/assets/products/cimento-joelho.jpg",
  "cimento-quadril": "src/assets/products/cimento-quadril.jpg",
  "espacadores-subiton": "src/assets/products/espacadores-subiton.png",
  "espacador-joelho": "src/assets/products/espacador-joelho.jpg",
  "espacador-quadril": "src/assets/products/espacador-quadril.jpg",
  aktibone: "src/assets/products/aktibone.png",
  nanogel: "src/assets/products/nanogel.png",
  betamix: "src/assets/products/betamix.png",
};

const medicalSources: Record<string, string> = {
  "surgical-team": "src/assets/medical/surgical-team.jpg",
  "surgical-procedure": "src/assets/medical/surgical-procedure.jpg",
  "operating-room": "src/assets/medical/operating-room.jpg",
};

const widths = [400, 800, 1200];

function ensure(path: string) {
  mkdirSync(path, { recursive: true });
}

async function optimizeProducts() {
  ensure(resolve(root, "public/images/products"));

  for (const [key, source] of Object.entries(productSources)) {
    const input = resolve(root, source);
    if (!existsSync(input)) {
      console.warn(`[skip] missing ${source}`);
      continue;
    }

    for (const width of widths) {
      const output = resolve(root, `public/images/products/${key}-${width}.webp`);
      ensure(dirname(output));

      await sharp(input)
        .rotate()
        .trim({ threshold: 12 })
        .resize({
          width,
          fit: "inside",
          withoutEnlargement: false,
          background: { r: 255, g: 255, b: 255, alpha: 0 },
        })
        .webp({ quality: 82, alphaQuality: 100, effort: 5 })
        .toFile(output);
    }

    console.log(`[product] ${key}`);
  }
}

async function optimizeMedical() {
  ensure(resolve(root, "public/images/medical"));

  for (const [key, source] of Object.entries(medicalSources)) {
    const input = resolve(root, source);
    if (!existsSync(input)) {
      console.warn(`[skip] missing ${source}`);
      continue;
    }

    for (const width of [800, 1600]) {
      const output = resolve(root, `public/images/medical/${key}-${width}.webp`);
      await sharp(input)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80, effort: 5 })
        .toFile(output);
    }

    console.log(`[medical] ${key}`);
  }
}

async function optimizeBrand() {
  ensure(resolve(root, "public/brand"));

  const logoSource = resolve(root, "src/assets/logo-c3-clean.png");
  if (existsSync(logoSource)) {
    await sharp(logoSource)
      .resize({ width: 480, withoutEnlargement: true })
      .png({ compressionLevel: 9 })
      .toFile(resolve(root, "public/brand/logo-c3.png"));

    for (const size of [32, 180, 192, 512]) {
      const fileName =
        size === 32 ? "favicon-32x32.png" : size === 180 ? "apple-touch-icon.png" : `icon-${size}.png`;

      await sharp(logoSource)
        .resize(size, size, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 0 } })
        .png({ compressionLevel: 9 })
        .toFile(resolve(root, `public/${fileName}`));
    }
  }

  const ogSource = resolve(root, "src/assets/og-image-source.png");
  if (existsSync(ogSource)) {
    await sharp(ogSource)
      .resize(1200, 630, { fit: "cover" })
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(resolve(root, "public/og-image.jpg"));
    console.log("[brand] og-image.jpg");
  }

  console.log("[brand] logo and icons");
}

await optimizeProducts();
await optimizeMedical();
await optimizeBrand();
console.log("Done.");
