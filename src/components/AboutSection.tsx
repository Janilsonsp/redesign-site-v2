import SectionHeading from "@/components/SectionHeading";

const features = [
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
    title: "Atendimento Especializado",
    description:
      "Equipe técnica qualificada para orientar na escolha dos melhores materiais cirúrgicos.",
  },
  {
    title: "Foco em Inovação",
    description:
      "Buscamos constantemente as melhores soluções tecnológicas para procedimentos médicos.",
  },
];

const pillars = [
  {
    title: "Missão",
    description:
      "Fornecer materiais cirúrgicos de alta tecnologia, assegurando qualidade e suporte técnico especializado, contribuindo para a eficiência e segurança dos procedimentos.",
  },
  {
    title: "Visão",
    description:
      "Consolidar-se como referência nacional na distribuição de materiais cirúrgicos, reconhecida pela excelência técnica, confiabilidade e compromisso com o cliente.",
  },
  {
    title: "Valores",
    description:
      "Segurança, inovação tecnológica, ética e transparência, excelência técnica e foco no cliente.",
  },
];

const AboutSection = () => (
  <section id="sobre" className="border-b border-border bg-paper py-20 md:py-28">
    <div className="container-wide">
      <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow="Quem Somos" title="Parceria estratégica para profissionais da saúde" />

          <div className="mt-6 space-y-4 text-muted-foreground">
            <p className="text-lg leading-relaxed">
              A <strong className="text-foreground">C3 Surgical Market</strong> é uma empresa
              especializada na comercialização de materiais cirúrgicos de alta tecnologia,
              atendendo hospitais, clínicas e profissionais da saúde em todo o Brasil.
            </p>
            <p className="text-sm leading-relaxed md:text-base">
              Nosso compromisso é oferecer soluções que aliem inovação, segurança e eficiência,
              contribuindo para procedimentos cirúrgicos mais precisos e seguros.
            </p>
            <p className="text-sm leading-relaxed md:text-base">
              Com atendimento consultivo e suporte técnico especializado, ajudamos você a
              encontrar os materiais cirúrgicos ideais para sua prática médica.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="relative overflow-hidden rounded-md border border-border bg-navy-950">
            <img
              src="/images/medical/operating-room-1600.webp"
              alt="Imagem ilustrativa de centro cirúrgico"
              loading="lazy"
              decoding="async"
              className="h-56 w-full object-cover md:h-64"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/10 to-transparent" />
            <p className="absolute bottom-3 left-4 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-white/70">
              Imagem ilustrativa de centro cirúrgico
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {features.map((feature, index) => (
            <div key={feature.title} className="border-t border-border pt-5">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-gold">
                0{index + 1}
              </p>
              <h3 className="mt-2 text-base font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow">Nossos Pilares</p>
          <h3 className="mt-3 text-2xl font-semibold text-foreground md:text-3xl">
            Missão, Visão e Valores
          </h3>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <div key={pillar.title} className="border-t border-border pt-5">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-gold">
                0{index + 1}
              </p>
              <h4 className="mt-2 text-lg font-semibold text-foreground">{pillar.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
