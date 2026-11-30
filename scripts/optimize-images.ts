import { existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import sharp from "sharp";

const root = resolve(".");
const productSources: Record<string, string> = {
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
  "adinizer-smart-kit": "src/assets/products/adinizer-smart-kit.png",
  "kit-initial-a": "src/assets/products/kit-initial-a.png",
  "kit-initial-r-xpert-2-4": "src/assets/products/kit-initial-r-xpert-2-4.png",
  "kemis-h1-h3": "src/assets/products/kemis-h1-h3.png",
  "lavagem-pulsatil-dafa": "src/assets/products/lavagem-pulsatil-dafa.png",
  "cleanup-desbridador-irrigador": "src/assets/products/cleanup-desbridador-irrigador.png",
  "osteovac-desbridamento-osseo": "src/assets/products/osteovac-desbridamento-osseo.png",
  "rapidlink-sistema-reparo-meniscal":
    "src/assets/products/rapidlink-sistema-reparo-meniscal.png",
  "rapidlink-sistema-reparo-meniscal-ponta":
    "src/assets/products/rapidlink-sistema-reparo-meniscal-ponta.png",
  "twinaccord-empurrador-cortador-sutura":
    "src/assets/products/twinaccord-empurrador-cortador-sutura.png",
  "equipo-irrigacao-flosteady": "src/assets/products/equipo-irrigacao-flosteady.png",
  "neuragen-guia-nervo": "src/assets/products/neuragen-guia-nervo.png",
  "neurawrap-protetor-nervo": "src/assets/products/neurawrap-protetor-nervo.png",
  "kit-vertebroplastia-dafa": "src/assets/products/kit-vertebroplastia-dafa.png",
  "kit-vertebroplastia-dafa-cuba":
    "src/assets/products/kit-vertebroplastia-dafa-cuba.png",
  "kit-discografia-exact-disk-dafa":
    "src/assets/products/kit-discografia-exact-disk-dafa.png",
  "cimento-osseo-subiton-vtp": "src/assets/products/cimento-osseo-subiton-vtp.png",
  "cimento-osseo-subiton-vtp-po":
    "src/assets/products/cimento-osseo-subiton-vtp-po.png",
  "kit-cifoplastia-dafa": "src/assets/products/kit-cifoplastia-dafa.png",
  "kit-cifoplastia-dafa-agulha": "src/assets/products/kit-cifoplastia-dafa-agulha.png",
  "kit-biopsia-vertebral-dafa": "src/assets/products/kit-biopsia-vertebral-dafa.png",
  "kit-aspiracao-irrigacao-cirurgica-dafa":
    "src/assets/products/kit-aspiracao-irrigacao-cirurgica-dafa.png",
  "kit-aspiracao-irrigacao-cirurgica-dafa-tubo":
    "src/assets/products/kit-aspiracao-irrigacao-cirurgica-dafa-tubo.png",
  "lamina-pro-cut-dafa": "src/assets/products/lamina-pro-cut-dafa.png",
  "pontas-piezo-volmed": "src/assets/products/pontas-piezo-volmed.png",
  "canulas-inovo-bloqueio-radiofrequencia":
    "src/assets/products/canulas-inovo-bloqueio-radiofrequencia.png",
  "broca-cortante-esferica": "src/assets/products/broca-cortante-esferica.png",
  "broca-diamantada-esferica": "src/assets/products/broca-diamantada-esferica.png",
  "broca-cortante-acorn": "src/assets/products/broca-cortante-acorn.png",
  "broca-cortante-cabeca-fosforo": "src/assets/products/broca-cortante-cabeca-fosforo.png",
  "broca-diamantada-cabeca-fosforo": "src/assets/products/broca-diamantada-cabeca-fosforo.png",
  "broca-cortante-flexivel-skb": "src/assets/products/broca-cortante-flexivel-skb.png",
  "broca-cortante-flexivel-cabeca-fosforo-skb": "src/assets/products/broca-cortante-flexivel-cabeca-fosforo-skb.png",
  "broca-diamantada-flexivel-skb": "src/assets/products/broca-diamantada-flexivel-skb.png",
  "broca-diamantada-cabeca-fosforo-skb": "src/assets/products/broca-diamantada-cabeca-fosforo-skb.png",
  "broca-cortante-bud": "src/assets/products/broca-cortante-bud.png",
  "broca-cortante-cilindrica": "src/assets/products/broca-cortante-cilindrica.png",
  "broca-cortante-oval": "src/assets/products/broca-cortante-oval.png",
  "broca-cortante-pera": "src/assets/products/broca-cortante-pera.png",
  "broca-cortante-esferica-carbide": "src/assets/products/broca-cortante-esferica-carbide.png",
  "broca-corte-lateral-tronco-conica-carbide": "src/assets/products/broca-corte-lateral-tronco-conica-carbide.png",
  "broca-corte-lateral-lindemann-carbide": "src/assets/products/broca-corte-lateral-lindemann-carbide.png",
  "micro-lamina-reciprocante": "src/assets/products/micro-lamina-reciprocante.png",
  "micro-raspa-reciprocante": "src/assets/products/micro-raspa-reciprocante.png",
  "fresa-percutanea": "src/assets/products/fresa-percutanea.png",
  "fastfit-anchor": "src/assets/products/fastfit-anchor.png",
  "fastfit-suspensao": "src/assets/products/fastfit-suspensao.png",
  "fastfit-knotless": "src/assets/products/fastfit-knotless.png",
  "suturas-fastfit": "src/assets/products/suturas-fastfit.png",
  "canula-artroscopia": "src/assets/products/canula-artroscopia.png",
  "gancho-compressao-sutura": "src/assets/products/gancho-compressao-sutura.png",
  "fitpass": "src/assets/products/fitpass.png",
  "tcasys": "src/assets/products/tcasys.png",
  "microft": "src/assets/products/microft.png",
  "fastfit-button": "src/assets/products/fastfit-button.png",
  "ponteira-flush": "src/assets/products/ponteira-flush.png",
  "canula-microdebridacao": "src/assets/products/canula-microdebridacao.png",
  "fresas-percutaneas": "src/assets/products/fresas-percutaneas.png",
  "quickclean": "src/assets/products/quickclean.png",
  "singjoint": "src/assets/products/singjoint.png",
  "membrana-plenum-tissue": "src/assets/products/membrana-plenum-tissue.png",
  "enxerto-plenum-oss-3d": "src/assets/products/enxerto-plenum-oss-3d.png",
  "enxerto-particulado-plenum": "src/assets/products/enxerto-particulado-plenum.png",
  "reprobone": "src/assets/products/reprobone.png",
  "reprobone-novo": "src/assets/products/reprobone-novo.png",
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
