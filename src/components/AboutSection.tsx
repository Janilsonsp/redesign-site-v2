import { Shield, Award, Users, Target } from "lucide-react";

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
      description: "Equipe técnica qualificada para orientar na escolha dos melhores equipamentos.",
    },
    {
      icon: Target,
      title: "Foco em Inovação",
      description: "Buscamos constantemente as melhores soluções tecnológicas para procedimentos médicos.",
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
                Sobre a Empresa
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
                Parceria estratégica para profissionais da saúde
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg">
                A <strong className="text-foreground">C3 Surgical Market</strong> é uma empresa especializada 
                na comercialização de equipamentos médicos e cirúrgicos de alta tecnologia, atendendo 
                hospitais, clínicas e profissionais da saúde em todo o Brasil.
              </p>
              <p>
                Nosso compromisso é oferecer soluções que aliem inovação, segurança e eficiência, 
                contribuindo para procedimentos cirúrgicos mais precisos e seguros. Trabalhamos 
                exclusivamente com produtos que possuem registro e conformidade regulatória, 
                garantindo a tranquilidade de nossos clientes.
              </p>
              <p>
                Com atendimento consultivo e suporte técnico especializado, ajudamos você a encontrar 
                os equipamentos ideais para sua prática médica.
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
      </div>
    </section>
  );
};

export default AboutSection;
