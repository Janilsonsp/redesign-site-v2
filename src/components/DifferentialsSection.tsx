import { ClipboardCheck, Clock, Layers, MessagesSquare } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const items = [
  {
    icon: Layers,
    title: "Portfólio especializado",
    description:
      "Linhas organizadas por especialidade e aplicação, da artroscopia à regeneração óssea.",
  },
  {
    icon: MessagesSquare,
    title: "Atendimento consultivo",
    description:
      "Você conversa com uma equipe que entende a rotina cirúrgica e ajuda a comparar alternativas.",
  },
  {
    icon: ClipboardCheck,
    title: "Seleção técnica",
    description:
      "Cada produto tem benefícios, indicações e especificações apresentados de forma objetiva.",
  },
  {
    icon: Clock,
    title: "Orçamento ágil",
    description:
      "A solicitação chega ao time comercial com o produto e o contexto do procedimento.",
  },
];

const DifferentialsSection = () => (
  <section id="diferenciais" className="border-b border-border bg-white py-20 md:py-28">
    <div className="container-wide">
      <SectionHeading
        eyebrow="Diferenciais"
        title="O que torna a conversa com a C3 diferente."
        lead="Menos catálogo genérico e mais contexto para escolher o produto adequado."
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {items.map((item, index) => (
          <div
            key={item.title}
            className="group flex gap-5 rounded-lg border border-border bg-paper/60 p-6 transition-colors hover:border-gold/40 hover:bg-white"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border bg-white text-primary transition-colors group-hover:border-gold/40 group-hover:text-gold">
              <item.icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[0.65rem] tracking-[0.16em] text-muted-foreground">
                  0{index + 1}
                </span>
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
              </div>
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
