import { Cpu, Shield, Package, HeadphonesIcon, Handshake } from "lucide-react";

const DifferentialsSection = () => {
  const differentials = [
    {
      icon: Cpu,
      title: "Alta Tecnologia",
      description: "Equipamentos de última geração com inovações que fazem diferença nos resultados cirúrgicos.",
    },
    {
      icon: Shield,
      title: "Segurança Cirúrgica",
      description: "Produtos desenvolvidos com foco na segurança do paciente e do profissional de saúde.",
    },
    {
      icon: Package,
      title: "Portfólio Completo",
      description: "Linha diversificada de produtos para ortopedia, artroscopia e cirurgia geral.",
    },
    {
      icon: HeadphonesIcon,
      title: "Suporte Especializado",
      description: "Equipe técnica disponível para orientação e acompanhamento pré e pós-venda.",
    },
    {
      icon: Handshake,
      title: "Parcerias Estratégicas",
      description: "Relacionamento com fabricantes reconhecidos internacionalmente no segmento médico.",
    },
  ];

  return (
    <section id="diferenciais" className="py-20 md:py-28 bg-card relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      <div className="container mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Por que nos escolher
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
            Diferenciais que fazem a diferença
          </h2>
          <p className="text-muted-foreground text-lg">
            Nossa missão é ser o parceiro ideal para profissionais da saúde, 
            oferecendo produtos de qualidade com atendimento de excelência.
          </p>
        </div>

        {/* Differentials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentials.map((item, index) => (
            <div
              key={index}
              className="group relative bg-background rounded-2xl p-8 border border-border hover:border-primary/30 hover:shadow-hover transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-gradient-hero rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <item.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{item.description}</p>

              {/* Decorative Element */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DifferentialsSection;
