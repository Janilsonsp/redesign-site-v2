import { Compass, Eye, Heart } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const pillars = [
  {
    icon: Compass,
    title: "Missão",
    description:
      "Aproximar profissionais da saúde de instrumentais e biomateriais adequados a cada procedimento, com atendimento consultivo e informação técnica clara.",
  },
  {
    icon: Eye,
    title: "Visão",
    description:
      "Ser reconhecida pela qualidade do portfólio e pela consistência no atendimento a hospitais, clínicas e consultórios.",
  },
  {
    icon: Heart,
    title: "Valores",
    description:
      "Ética, transparência, precisão técnica e respeito ao tempo de quem trabalha na linha de frente da cirurgia.",
  },
];

const PartnersHoneycomb = () => (
  <svg
    viewBox="0 0 420 420"
    role="img"
    aria-label="Favo de mel com três células destacadas representando os três sócios da C3"
    className="h-full w-full"
  >
    <defs>
      <linearGradient id="gold-cell" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="hsl(42 70% 62%)" />
        <stop offset="100%" stopColor="hsl(42 55% 45%)" />
      </linearGradient>
    </defs>

    {[
      { x: 210, y: 92, fill: "url(#gold-cell)" },
      { x: 108, y: 150, fill: "url(#gold-cell)" },
      { x: 312, y: 150, fill: "url(#gold-cell)" },
      { x: 108, y: 268, fill: "none" },
      { x: 210, y: 326, fill: "none" },
      { x: 312, y: 268, fill: "none" },
      { x: 210, y: 210, fill: "hsl(210 48% 13%)" },
    ].map((cell, index) => (
      <polygon
        key={index}
        points="0,-52 45,-26 45,26 0,52 -45,26 -45,-26"
        transform={`translate(${cell.x} ${cell.y})`}
        fill={cell.fill}
        stroke="hsl(42 55% 52%)"
        strokeWidth={cell.fill === "none" ? 1.2 : 0}
        opacity={cell.fill === "none" ? 0.45 : 1}
      />
    ))}

    <text
      x="210"
      y="210"
      textAnchor="middle"
      dominantBaseline="middle"
      fill="white"
      fontSize="42"
      fontFamily="IBM Plex Sans, sans-serif"
      fontWeight="600"
      letterSpacing="-2"
    >
      C3
    </text>
  </svg>
);

const AboutSection = () => (
  <section id="sobre" className="border-b border-border bg-paper py-20 md:py-28">
    <div className="container-wide">
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Quem somos"
            title="Três trajetórias, um compromisso com a cirurgia."
            lead="A C3 Surgical Market nasceu da união de três sócios e do desejo de tornar o acesso a instrumentais cirúrgicos mais direto, técnico e transparente."
          />

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground md:text-base">
            <p>
              Reunimos em um só portfólio linhas de ortopedia, artroscopia, cirurgia
              geral e regeneração óssea. O atendimento é consultivo: entendemos a
              aplicação antes de sugerir o produto.
            </p>
            <p>
              O favo de mel é a nossa assinatura. Ele representa a união dos sócios e
              a ideia de que cada peça do portfólio existe para se encaixar em um
              procedimento específico.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-md bg-navy-950">
              <span className="font-mono text-sm font-semibold text-gold">C3</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Uma operação comercial enxuta, próxima do cliente e focada em
              especificação técnica.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="relative rounded-lg border border-border bg-white p-6 shadow-soft">
            <PartnersHoneycomb />
            <p className="mt-2 text-center font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
              A união de três sócios deu origem à C3
            </p>
          </div>
        </div>
      </div>

      <div className="mt-16 grid gap-4 md:grid-cols-3">
        {pillars.map((pillar) => (
          <div key={pillar.title} className="rounded-lg border border-border bg-white p-6">
            <pillar.icon className="h-5 w-5 text-gold" strokeWidth={1.6} aria-hidden="true" />
            <h3 className="mt-4 text-base font-semibold text-foreground">{pillar.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
