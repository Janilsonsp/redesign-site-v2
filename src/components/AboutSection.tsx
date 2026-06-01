import { Shield, Award, Users, Target, Compass, Eye, Heart } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Shield,
      title: "Compromisso com Segurança",
      description: "Todos os produtos possuem registro ANVISA e atendem às normas regulatórias vigentes.",
    },
    {
      icon: Award,
      title: "Qualidade Certificada",
      description: "Trabalhamos com fabricantes reconhecidos mundialmente e produtos com certificação internacional.",
    },
    {
      icon: Users,
      title: "Atendimento Especializado",
      description: "Equipe técnica qualificada para orientar na escolha dos melhores materiais cirúrgicos.",
    },
    {
      icon: Target,
      title: "Foco em Inovação",
      description: "Buscamos constantemente as melhores soluções tecnológicas para procedimentos médicos.",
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

  return (
    <section id="sobre" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                Quem Somos
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Parceria estratégica para profissionais da saúde
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg">
                A <strong className="text-foreground">C3 Surgical Market</strong> é uma empresa
                especializada na comercialização de materiais cirúrgicos de alta tecnologia,
                atendendo hospitais, clínicas e profissionais da saúde em todo o Brasil.
              </p>
              <p>
                Nosso compromisso é oferecer soluções que aliem inovação, segurança e eficiência,
                contribuindo para procedimentos cirúrgicos mais precisos e seguros. Trabalhamos
                exclusivamente com produtos que possuem registro e conformidade regulatória,
                garantindo a tranquilidade de nossos clientes.
              </p>
              <p>
                Com atendimento consultivo e suporte técnico especializado, ajudamos você a
                encontrar os materiais cirúrgicos ideais para sua prática médica.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 bg-background rounded-2xl border border-border hover:shadow-card transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission / Vision / Values */}
        <div className="mt-20 md:mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Nossos Pilares
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-3">
              Missão, Visão e Valores
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="relative p-8 bg-background rounded-2xl border border-border hover:border-primary/40 hover:shadow-hover transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-hero rounded-xl flex items-center justify-center mb-5 shadow-md">
                  <pillar.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">{pillar.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
