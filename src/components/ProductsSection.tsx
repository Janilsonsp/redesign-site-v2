import { ArrowRight, Bone, Scissors, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProductsSection = () => {
  const whatsappLink = "https://wa.me/5511996420960?text=Olá! Gostaria de solicitar um orçamento.";

  const categories = [
    {
      icon: Bone,
      title: "Ortopedia",
      color: "primary",
      products: [
        {
          name: "Cimentos Ortopédicos Subiton",
          description: "Cimento ósseo de alta viscosidade para artroplastias de joelho e quadril.",
          benefits: ["Alta resistência mecânica", "Tempo de trabalho adequado", "Excelente fixação"],
          indication: "Indicado para fixação de próteses em procedimentos de artroplastia.",
        },
        {
          name: "Espaçadores Subiton",
          description: "Espaçadores de cimento com antibiótico para tratamento de infecções articulares.",
          benefits: ["Liberação controlada de antibiótico", "Modelos para joelho e quadril", "Pré-moldados"],
          indication: "Tratamento de infecções periprotéticas em artroplastias.",
        },
      ],
    },
    {
      icon: Scissors,
      title: "Artroscopia",
      color: "accent",
      products: [
        {
          name: "Passador de Sutura EasyPass",
          description: "Sistema de passagem de sutura para procedimentos artroscópicos.",
          benefits: ["Versões Multi-fire, Joelho, Menisco e Frog", "Fácil manuseio", "Alta precisão"],
          indication: "Reparo de menisco, ligamentos e tecidos moles em artroscopia.",
        },
        {
          name: "Cânulas TracPort",
          description: "Cânulas artroscópicas em silicone e rosqueadas para acesso cirúrgico.",
          benefits: ["Excelente vedação", "Diversos diâmetros", "Rosqueadas ou lisas"],
          indication: "Acesso e manutenção de portais em cirurgias artroscópicas.",
        },
        {
          name: "Broca Retrógrada e Instrumentais",
          description: "Conjunto de brocas e instrumentais especializados para artroscopia.",
          benefits: ["Alta durabilidade", "Precisão cirúrgica", "Compatibilidade ampla"],
          indication: "Procedimentos de tunelização e preparo ósseo em artroscopia.",
        },
      ],
    },
    {
      icon: Activity,
      title: "Cirurgia Geral / Bariátrica",
      color: "trust",
      products: [
        {
          name: "Sistema Cirúrgico Ultrassônico easyUS™",
          description: "Bisturi ultrassônico para dissecção e coagulação simultânea de tecidos.",
          benefits: ["Menor dano térmico", "Hemostasia eficiente", "Tempo cirúrgico reduzido"],
          indication: "Cirurgias laparoscópicas, bariátricas e procedimentos gerais.",
        },
        {
          name: "Grampeador Linear Universal easyEndo™",
          description: "Grampeador endoscópico linear para secção e anastomose de tecidos.",
          benefits: ["Cargas intercambiáveis", "Articulação ergonômica", "Fechamento seguro"],
          indication: "Cirurgias bariátricas, gastrectomias e ressecções intestinais.",
        },
        {
          name: "Trocater Descartável Abdominal",
          description: "Trocateres descartáveis para acesso laparoscópico seguro.",
          benefits: ["Ponta de segurança", "Válvula universal", "Diversos diâmetros"],
          indication: "Acesso minimamente invasivo em cirurgias laparoscópicas.",
        },
      ],
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "accent":
        return "bg-accent/10 text-accent";
      case "trust":
        return "bg-trust-green/10 text-trust-green";
      default:
        return "bg-primary/10 text-primary";
    }
  };

  return (
    <section id="produtos" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Nosso Portfólio
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
            Equipamentos de alta tecnologia para sua prática cirúrgica
          </h2>
          <p className="text-muted-foreground text-lg">
            Conheça nossa linha de produtos médicos e cirúrgicos, selecionados para 
            oferecer o melhor em precisão, segurança e desempenho.
          </p>
        </div>

        {/* Categories */}
        <div className="space-y-16">
          {categories.map((category, catIndex) => (
            <div key={catIndex} className="space-y-8">
              {/* Category Header */}
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getColorClasses(category.color)}`}>
                  <category.icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">{category.title}</h3>
              </div>

              {/* Products Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.products.map((product, prodIndex) => (
                  <div
                    key={prodIndex}
                    className="group bg-card rounded-2xl border border-border p-6 hover:shadow-card transition-all duration-300"
                  >
                    <h4 className="font-semibold text-foreground text-lg mb-3">{product.name}</h4>
                    <p className="text-muted-foreground text-sm mb-4">{product.description}</p>
                    
                    {/* Benefits */}
                    <div className="space-y-2 mb-4">
                      {product.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {/* Indication */}
                    <div className="bg-muted rounded-lg p-3 mb-4">
                      <p className="text-xs text-muted-foreground">
                        <strong className="text-foreground">Indicação:</strong> {product.indication}
                      </p>
                    </div>

                    {/* CTA */}
                    <a href={`${whatsappLink} Produto: ${product.name}`} target="_blank" rel="noopener noreferrer">
                      <Button 
                        variant="outline" 
                        className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      >
                        Solicitar orçamento
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
