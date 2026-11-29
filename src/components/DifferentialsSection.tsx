import { Cpu, Handshake, Headphones, Package, Shield } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const items = [
  {
    icon: Cpu,
    title: "Alta Tecnologia",
    description:
      "Equipamentos de última geração com inovações que fazem diferença nos resultados cirúrgicos.",
  },
  {
    icon: Shield,
    title: "Segurança Cirúrgica",
    description:
      "Produtos desenvolvidos com foco na segurança do paciente e do profissional de saúde.",
  },
  {
    icon: Package,
    title: "Portfólio Completo",
    description:
      "Linha diversificada de produtos para ortopedia, artroscopia e cirurgia geral.",
  },
  {
    icon: Headphones,
    title: "Suporte Especializado",
    description:
      "Equipe técnica disponível para orientação e acompanhamento pré e pós-venda.",
  },
  {
    icon: Handshake,
    title: "Parcerias Estratégicas",
    description:
      "Relacionamento com fabricantes reconhecidos internacionalmente no segmento médico.",
  },
];

const DifferentialsSection = () => (
  <section id="diferenciais" className="border-b border-border bg-white py-20 md:py-28">
    <div className="container-wide">
      <SectionHeading
        eyebrow="Por que nos escolher"
        title="Particularidades que entregam resultado"
        lead="Nossa missão é ser o parceiro ideal para profissionais da saúde, oferecendo produtos de qualidade com atendimento de excelência."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="group flex gap-5 rounded-lg border border-border bg-paper/60 p-6 transition-colors hover:border-gold/40 hover:bg-white"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-white text-primary transition-colors group-hover:border-gold/40 group-hover:text-gold">
              <item.icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default DifferentialsSection;
