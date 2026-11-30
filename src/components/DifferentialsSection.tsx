import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { products } from "@/data/products";

const items = [
  {
    title: "Alta Tecnologia",
    description:
      "Equipamentos de última geração com inovações que fazem diferença nos resultados cirúrgicos.",
  },
  {
    title: "Segurança Cirúrgica",
    description:
      "Produtos desenvolvidos com foco na segurança do paciente e do profissional de saúde.",
  },
  {
    title: "Portfólio Completo",
    description:
      "Linha diversificada de produtos para ortopedia, artroscopia e cirurgia geral.",
  },
  {
    title: "Suporte Especializado",
    description:
      "Equipe técnica disponível para orientação e acompanhamento pré e pós-venda.",
  },
  {
    title: "Parcerias Estratégicas",
    description:
      "Relacionamento com fabricantes reconhecidos internacionalmente no segmento médico.",
  },
];

const DifferentialsSection = () => {
  const showcase = products.find((product) => product.id === "adinizer-smart-kit");
  const image = showcase?.images[0];

  return (
    <section id="diferenciais" className="border-b border-border bg-white py-20 md:py-28">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Por que nos escolher"
          title="Particularidades que entregam resultado"
          lead="Nossa missão é ser o parceiro ideal para profissionais da saúde, oferecendo produtos de qualidade com atendimento de excelência."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {showcase && image && (
            <Link
              to={`/produtos/${showcase.slug}`}
              className="group self-start rounded-md border border-border bg-paper p-5 transition-colors hover:border-gold/50"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-primary">
                  Medicina regenerativa
                </p>
                <p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-muted-foreground">
                  Adinizer Smart Kit
                </p>
              </div>
              <div className="relative mt-4 aspect-[4/3] border border-border bg-white">
                <img
                  src={image.src}
                  srcSet={image.srcSet}
                  sizes="(min-width: 1024px) 360px, 90vw"
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  className="product-image h-full w-full object-contain p-5 transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted-foreground">
                  Imagens ilustrativas
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  Ver produto
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          )}

          <div className="divide-y divide-border border-t border-border">
            {items.map((item, index) => (
              <div
                key={item.title}
                className="grid gap-3 py-5 sm:grid-cols-[auto_1fr] sm:gap-6"
              >
                <span className="font-mono text-[0.62rem] leading-6 text-gold">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
