import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, MessageCircle, SearchCheck } from "lucide-react";
import HoneycombPattern from "@/components/brand/HoneycombPattern";
import SectionHeading from "@/components/SectionHeading";

const steps = [
  {
    icon: ClipboardList,
    title: "Conte sua necessidade",
    description:
      "Informe a especialidade, o procedimento e o produto de interesse pelo formulário ou WhatsApp.",
  },
  {
    icon: SearchCheck,
    title: "Receba uma recomendação",
    description:
      "Nossa equipe comercial organiza as opções do portfólio e esclarece as especificações técnicas.",
  },
  {
    icon: MessageCircle,
    title: "Solicite o orçamento",
    description:
      "Você recebe o retorno comercial pelo canal escolhido, com as condições para a sua instituição.",
  },
];

const ProcessSection = () => (
  <section className="relative overflow-hidden bg-navy-900 py-20 text-white md:py-28">
    <div className="absolute inset-0" aria-hidden="true">
      <HoneycombPattern className="absolute inset-0 h-full w-full" opacity={0.06} />
      <div className="absolute inset-0 grid-lines opacity-40" />
    </div>

    <div className="container-wide relative z-10">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Como funciona"
            title="Um caminho simples entre a necessidade e o orçamento."
            lead="Sem cadastro e sem burocracia. Você fala direto com o time comercial da C3."
            light
          />
          <Link
            to="/#orcamento"
            className="mt-8 inline-flex h-11 items-center gap-2 rounded-md bg-gold px-5 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold/90"
          >
            Começar agora
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative rounded-lg border border-white/10 bg-white/[0.04] p-6"
            >
              <span className="font-mono text-xs tracking-[0.2em] text-gold">0{index + 1}</span>
              <step.icon className="mt-6 h-6 w-6 text-gold" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-5 text-base font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver/65">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ProcessSection;
