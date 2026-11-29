import { Award, Compass, Eye, Heart, Shield, Target, Users } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const features = [
  {
    icon: Shield,
    title: "Compromisso com Segurança",
    description:
      "Todos os produtos possuem registro ANVISA e atendem às normas regulatórias vigentes.",
  },
  {
    icon: Award,
    title: "Qualidade Certificada",
    description:
      "Trabalhamos com fabricantes reconhecidos mundialmente e produtos com certificação internacional.",
  },
  {
    icon: Users,
    title: "Atendimento Especializado",
    description:
      "Equipe técnica qualificada para orientar na escolha dos melhores materiais cirúrgicos.",
  },
  {
    icon: Target,
    title: "Foco em Inovação",
    description:
      "Buscamos constantemente as melhores soluções tecnológicas para procedimentos médicos.",
  },
];

const pillars = [
  {
    icon: Compass,
    title: "Missão",
    description:
      "Fornecer materiais cirúrgicos de alta tecnologia, assegurando qualidade, conformidade regulatória e suporte técnico especializado, contribuindo para a eficiência e segurança dos procedimentos.",
  },
  {
    icon: Eye,
    title: "Visão",
    description:
      "Consolidar-se como referência nacional na distribuição de materiais cirúrgicos, reconhecida pela excelência técnica, confiabilidade e compromisso com as normas regulatórias.",
  },
  {
    icon: Heart,
    title: "Valores",
    description:
      "Conformidade regulatória, qualidade certificada, segurança, inovação tecnológica, ética e transparência, excelência técnica e foco no cliente.",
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
              contribuindo para procedimentos cirúrgicos mais precisos e seguros. Trabalhamos
              exclusivamente com produtos que possuem registro e conformidade regulatória,
              garantindo a tranquilidade de nossos clientes.
            </p>
            <p className="text-sm leading-relaxed md:text-base">
              Com atendimento consultivo e suporte técnico especializado, ajudamos você a
              encontrar os materiais cirúrgicos ideais para sua prática médica.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-border bg-white p-6 shadow-soft transition-colors hover:border-gold/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-paper text-primary">
                <feature.icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 md:mt-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow">Nossos Pilares</p>
          <h3 className="mt-3 text-2xl font-semibold text-foreground md:text-3xl">
            Missão, Visão e Valores
          </h3>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-lg border border-border bg-white p-6 transition-colors hover:border-gold/40"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-navy-950 text-gold">
                <pillar.icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h4 className="mt-4 text-lg font-semibold text-foreground">{pillar.title}</h4>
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
