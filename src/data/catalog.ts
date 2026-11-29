export type CategoryId =
  | "ortopedia"
  | "artroscopia"
  | "cirurgia-geral"
  | "regeneracao-ossea";

export type CategoryIcon = "bone" | "target" | "stethoscope" | "activity";

export interface CatalogCategory {
  id: CategoryId;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: CategoryIcon;
}

export interface Spec {
  label: string;
  value: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  shortDescription: string;
  description: string;
  benefits: string[];
  indications: string[];
  specs: Spec[];
  imageKeys: string[];
  featured?: boolean;
}

export const catalogCategories: CatalogCategory[] = [
  {
    id: "ortopedia",
    slug: "ortopedia",
    name: "Ortopedia",
    shortName: "Ortopedia",
    description: "Cimentos e espaçadores ortopédicos de alta performance",
    icon: "bone",
  },
  {
    id: "artroscopia",
    slug: "artroscopia",
    name: "Artroscopia",
    shortName: "Artroscopia",
    description: "Instrumentos de precisão para procedimentos artroscópicos",
    icon: "target",
  },
  {
    id: "cirurgia-geral",
    slug: "cirurgia-geral",
    name: "Cirurgia Geral / Bariátrica",
    shortName: "Cirurgia Geral",
    description: "Sistemas avançados para cirurgias gerais e bariátricas",
    icon: "stethoscope",
  },
  {
    id: "regeneracao-ossea",
    slug: "regeneracao-ossea",
    name: "Regeneração Óssea",
    shortName: "Regeneração Óssea",
    description: "Biomateriais e géis para regeneração tecidual e óssea",
    icon: "activity",
  },
];

export const catalogProducts: CatalogProduct[] = [
  {
    id: "easyust",
    slug: "easyust-sistema-ultrassonico",
    name: "easyUS™ Tesoura Multifunções",
    category: "cirurgia-geral",
    shortDescription:
      "Previne o superaquecimento e proporciona velocidade de transecção mais rápida. Tecnologia LMT que reduz danos térmicos, mantém temperatura controlada da lâmina e reduz adesão dos tecidos.",
    description:
      "Previne o superaquecimento e proporciona velocidade de transecção mais rápida. Tecnologia LMT que reduz danos térmicos, mantém temperatura controlada da lâmina e reduz adesão dos tecidos.",
    benefits: [],
    indications: ["Cirurgias bariátricas, torácicas e colorretais"],
    specs: [
      { label: "Tecnologia", value: "Energia ultrassônica" },
      { label: "Selagem vascular", value: "Até 5 mm" },
      { label: "Rotação", value: "360°" },
      {
        label: "Aplicações",
        value: "Bariátrica, torácica, colorretal e laparoscópica",
      },
    ],
    imageKeys: ["easyus-tesoura", "easyus-ultrassonico"],
    featured: true,
  },
  {
    id: "easyendot",
    slug: "easyendot-grampeador-universal",
    name: "easyEndo™ Grampeador Universal de Corte Linear",
    category: "cirurgia-geral",
    shortDescription:
      "Grampeador universal com mecanismo de preensão com uma mão. Design de segurança que facilita a liberação e garante segurança operacional. Tensão mínima nos tecidos-alvo e menor estresse nos tecidos circundantes.",
    description:
      "Grampeador universal com mecanismo de preensão com uma mão. Design de segurança que facilita a liberação e garante segurança operacional. Tensão mínima nos tecidos-alvo e menor estresse nos tecidos circundantes.",
    benefits: [],
    indications: ["Cirurgias gerais e bariátricas"],
    specs: [
      { label: "Comprimentos", value: "70 mm, 105 mm e 250 mm" },
      { label: "Diâmetro", value: "12 mm" },
      { label: "Articulação", value: "120°" },
      { label: "Alturas de grampo", value: "2,5 / 3,8 / 4,5 / 6,0 mm" },
    ],
    imageKeys: ["easyendo-grampeador"],
    featured: true,
  },
  {
    id: "easycs",
    slug: "easycs-grampeador-circular",
    name: "easyCS Grampeador Circular",
    category: "cirurgia-geral",
    shortDescription:
      "Grampeador circular para anastomoses com unidades de carga descartáveis.",
    description:
      "Instrumento para anastomoses circulares em cirurgias do aparelho digestivo, com unidades de carga de uso único e alturas de grampo variadas. Projetado para padronizar o grampeamento e facilitar o posicionamento.",
    benefits: [],
    indications: [
      "Cirurgia bariátrica",
      "Cirurgia gástrica",
      "Cirurgia colorretal",
      "Anastomoses do aparelho digestivo",
    ],
    specs: [
      { label: "Tipo", value: "Grampeador circular" },
      { label: "Uso", value: "Unidades de carga descartáveis" },
      {
        label: "Disponibilidade",
        value: "Consulte diâmetros e alturas de grampo",
      },
    ],
    imageKeys: ["easycs-grampeador-circular"],
  },
  {
    id: "easylc",
    slug: "easylc-grampeador-linear-cortante",
    name: "easyLC Grampeador Linear Cortante",
    category: "cirurgia-geral",
    shortDescription:
      "Grampeamento e corte linear para ressecções em cirurgia geral.",
    description:
      "Grampeador linear cortante para ressecções e anastomoses, com acionamento ergonômico e unidades de carga descartáveis. Indicado para procedimentos que exigem selagem e corte simultâneos.",
    benefits: [],
    indications: [
      "Cirurgia geral",
      "Cirurgia bariátrica",
      "Cirurgia colorretal",
      "Ressecções",
    ],
    specs: [
      { label: "Tipo", value: "Grampeador linear cortante" },
      { label: "Uso", value: "Unidades de carga descartáveis" },
      {
        label: "Disponibilidade",
        value: "Consulte comprimentos e alturas de grampo",
      },
    ],
    imageKeys: ["easylc-linear-cutter"],
  },
  {
    id: "trocater",
    slug: "trocater-articulado",
    name: "Trocater Articulado",
    category: "cirurgia-geral",
    shortDescription:
      "Acesso laparoscópico com ponta articulável e vedação eficiente.",
    description:
      "Trocater descartável para acesso laparoscópico, com ponta articulável que amplia a liberdade de posicionamento e auxilia na manipulação dos instrumentos. O sistema de vedação reduz o vazamento de gás e mantém o pneumoperitônio.",
    benefits: [],
    indications: [
      "Cirurgia laparoscópica",
      "Cirurgia bariátrica",
      "Cirurgia geral",
    ],
    specs: [
      { label: "Tipo", value: "Trocater descartável articulado" },
      { label: "Uso", value: "Acesso laparoscópico" },
      { label: "Disponibilidade", value: "Consulte diâmetros" },
    ],
    imageKeys: ["trocater-articulado"],
  },
  {
    id: "broca-retrograda",
    slug: "broca-retrograda",
    name: "Broca Retrógrada",
    category: "artroscopia",
    shortDescription:
      "Permite ao cirurgião a realização de túneis transósseos na tíbia e no fêmur em procedimentos artroscópicos. Perfuração anatômica do túnel femoral sem necessidade de hiperflexão do joelho.",
    description:
      "Permite ao cirurgião a realização de túneis transósseos na tíbia e no fêmur em procedimentos artroscópicos. Perfuração anatômica do túnel femoral sem necessidade de hiperflexão do joelho.",
    benefits: [],
    indications: ["Reconstrução ligamentar LCA/LCP"],
    specs: [
      { label: "Aplicação", value: "Reconstrução ligamentar LCA/LCP" },
      { label: "Técnica", value: "Túnel femoral sem hiperflexão" },
      { label: "Uso", value: "Artroscopia de joelho" },
    ],
    imageKeys: ["broca-retrograda"],
  },
  {
    id: "canula-silicone-tracport",
    slug: "canula-silicone-tracport",
    name: "Cânula de Silicone TracPort",
    category: "artroscopia",
    shortDescription:
      "Design bilateral de baixo perfil que maximiza espaço de trabalho. Material flexível que evita traumas nos tecidos. Estrutura fechada com textura especial que reduz vazamento de fluidos.",
    description:
      "Design bilateral de baixo perfil que maximiza espaço de trabalho. Material flexível que evita traumas nos tecidos. Estrutura fechada com textura especial que reduz vazamento de fluidos.",
    benefits: [],
    indications: ["Artroscopia de joelho e ombro"],
    specs: [
      { label: "Material", value: "Silicone flexível" },
      { label: "Design", value: "Baixo perfil bilateral" },
      { label: "Uso", value: "Artroscopia de joelho e ombro" },
    ],
    imageKeys: ["canula-silicone-tracport", "canulas-tracport"],
  },
  {
    id: "canula-rosqueada-tracport",
    slug: "canula-rosqueada-tracport",
    name: "Cânula Rosqueada TracPort",
    category: "artroscopia",
    shortDescription:
      "Estrutura fechada que reduz vazamento de fluidos. Corpo transparente para fácil visualização. Design original da rosca com excelente retenção na articulação e ergonomia para fácil manuseio.",
    description:
      "Estrutura fechada que reduz vazamento de fluidos. Corpo transparente para fácil visualização. Design original da rosca com excelente retenção na articulação e ergonomia para fácil manuseio.",
    benefits: [],
    indications: ["Acesso artroscópico"],
    specs: [
      { label: "Material", value: "Corpo transparente" },
      { label: "Fixação", value: "Rosca de retenção" },
      { label: "Uso", value: "Acesso artroscópico" },
    ],
    imageKeys: ["canula-rosqueada-tracport", "canulas-tracport"],
  },
  {
    id: "easypass-dupla-sutura",
    slug: "easypass-dupla-sutura",
    name: "Passador de Dupla-Sutura EasyPass",
    category: "artroscopia",
    shortDescription:
      "Alta eficiência: passe duas suturas em uma única etapa. Design ergonômico para operação com uma mão. Agulha de nitinol para controle preciso. Mandíbula agarra tecidos com até 12mm. Compatível com cânulas de 5mm.",
    description:
      "Alta eficiência: passe duas suturas em uma única etapa. Design ergonômico para operação com uma mão. Agulha de nitinol para controle preciso. Mandíbula agarra tecidos com até 12mm. Compatível com cânulas de 5mm.",
    benefits: [],
    indications: ["Procedimentos artroscópicos gerais"],
    specs: [
      { label: "Suturas", value: "Duas por passagem" },
      { label: "Mandíbula", value: "Apreensão de até 12 mm" },
      { label: "Compatibilidade", value: "Cânulas de 5 mm" },
    ],
    imageKeys: ["easypass-dupla-sutura"],
    featured: true,
  },
  {
    id: "easypass-joelho",
    slug: "easypass-joelho",
    name: "Passador de Sutura para Joelho EasyPass",
    category: "artroscopia",
    shortDescription:
      "Permite passar e capturar sutura em espaços reduzidos, em um único passo, através de um único portal. Compatível com fios de sutura 0# e 2-0#. Alta eficiência e versatilidade.",
    description:
      "Permite passar e capturar sutura em espaços reduzidos, em um único passo, através de um único portal. Compatível com fios de sutura 0# e 2-0#. Alta eficiência e versatilidade.",
    benefits: [],
    indications: ["Sutura do corno posterior e raiz do menisco"],
    specs: [
      { label: "Fios compatíveis", value: "0# e 2-0#" },
      { label: "Acesso", value: "Portal único" },
      { label: "Aplicação", value: "Joelho" },
    ],
    imageKeys: ["easypass-joelho-menisco", "easypass-joelho"],
  },
  {
    id: "easypass-frog",
    slug: "easypass-frog",
    name: "Passador de Sutura EasyPass Frog",
    category: "artroscopia",
    shortDescription:
      "Passador de sutura de baixo perfil para reparos meniscais.",
    description:
      "Instrumento para passagem de sutura em procedimentos artroscópicos, com design de baixo perfil e ponta que facilita a captura de tecido em espaços articulares estreitos.",
    benefits: [],
    indications: ["Reparo meniscal", "Artroscopia de joelho"],
    specs: [
      { label: "Tipo", value: "Passador de sutura" },
      { label: "Aplicação", value: "Reparos meniscais" },
      { label: "Disponibilidade", value: "Consulte medidas" },
    ],
    imageKeys: ["easypass-frog"],
  },
  {
    id: "easypass-multifire",
    slug: "easypass-multifire",
    name: "Passador de Sutura Multi-fire EasyPass",
    category: "artroscopia",
    shortDescription:
      "Passador de sutura multi-disparo para maior eficiência no reparo.",
    description:
      "Passador de sutura com sistema multi-disparo para procedimentos artroscópicos, reduzindo o número de trocas de instrumento e agilizando a passagem de suturas.",
    benefits: [],
    indications: [
      "Reparo de tendões",
      "Artroscopia de joelho e ombro",
      "Procedimentos que exigem múltiplas suturas",
    ],
    specs: [
      { label: "Tipo", value: "Passador de sutura multi-disparo" },
      { label: "Aplicação", value: "Artroscopia" },
      { label: "Disponibilidade", value: "Consulte medidas" },
    ],
    imageKeys: ["easypass-multifire"],
  },
  {
    id: "cimentos-subiton",
    slug: "cimentos-ortopedicos-subiton",
    name: "Cimentos Ortopédicos Subiton",
    category: "ortopedia",
    shortDescription:
      "Cimentos acrílicos para fixações ósseas com excelente resistência ao desgaste. Versão RO (alta viscosidade) para joelho e GUN (baixa viscosidade) para quadril. Disponíveis com antibiótico gentamicina.",
    description:
      "Cimentos acrílicos para fixações ósseas com excelente resistência ao desgaste. Versão RO (alta viscosidade) para joelho e GUN (baixa viscosidade) para quadril. Disponíveis com antibiótico gentamicina.",
    benefits: [],
    indications: ["Artroplastia de joelho e quadril"],
    specs: [
      { label: "Apresentação", value: "RO (joelho) e GUN (quadril)" },
      { label: "Antibiótico", value: "Disponível com gentamicina" },
      { label: "Aplicação", value: "Artroplastia de joelho e quadril" },
    ],
    imageKeys: ["cimentos-subiton", "cimento-joelho", "cimento-quadril"],
    featured: true,
  },
  {
    id: "espacadores-subiton",
    slug: "espacadores-subiton",
    name: "Espaçadores Subiton",
    category: "ortopedia",
    shortDescription:
      "Substituem provisoriamente componentes protéticos infectados. Melhoram qualidade de vida durante cura da infecção e simplificam cirurgia de revisão. Liberação eficaz de antibiótico 'in loco'.",
    description:
      "Substituem provisoriamente componentes protéticos infectados. Melhoram qualidade de vida durante cura da infecção e simplificam cirurgia de revisão. Liberação eficaz de antibiótico 'in loco'.",
    benefits: [],
    indications: ["Revisão de artroplastia de joelho e quadril"],
    specs: [
      { label: "Aplicação", value: "Revisão de artroplastia" },
      { label: "Função", value: "Substituição provisória" },
      { label: "Liberação", value: "Antibiótico local" },
    ],
    imageKeys: [
      "espacadores-subiton",
      "espacador-joelho",
      "espacador-quadril",
    ],
  },
  {
    id: "aktibone",
    slug: "aktibone-substituto-osseo",
    name: "AktiBone™ Substituto Ósseo Bioativo",
    category: "regeneracao-ossea",
    shortDescription:
      "Dispositivo sintético, bioativo e reabsorvível à base de vidro bioativo 45S5 destinado ao preenchimento de defeitos ósseos em adultos e crianças. Disponível em grânulos e putty injetável. Estimula a regeneração óssea a nível genético e apresenta efeito bactericida comprovado.",
    description:
      "Dispositivo sintético, bioativo e reabsorvível à base de vidro bioativo 45S5 destinado ao preenchimento de defeitos ósseos em adultos e crianças. Disponível em grânulos e putty injetável. Estimula a regeneração óssea a nível genético e apresenta efeito bactericida comprovado.",
    benefits: [],
    indications: [
      "Cirurgia ortopédica, coluna, buco-maxilo facial, preenchimento de defeitos ósseos e cavidades tumorais",
    ],
    specs: [
      { label: "Material", value: "Vidro bioativo 45S5" },
      { label: "Apresentações", value: "Grânulos e putty injetável" },
      { label: "Aplicação", value: "Preenchimento de defeitos ósseos" },
    ],
    imageKeys: ["aktibone"],
  },
  {
    id: "nanogel",
    slug: "nanogel-substituto-osseo-injetavel",
    name: "NANOGEL® Substituto Ósseo Injetável",
    category: "regeneracao-ossea",
    shortDescription:
      "Material de substituição óssea em gel de nanohidroxiapatita, osteocondutor, projetado para preencher defeitos ósseos não intrínsecos à estabilidade óssea. Biocompatível, com regeneração rápida e completa eliminação em menos de 1 ano.",
    description:
      "Material de substituição óssea em gel de nanohidroxiapatita, osteocondutor, projetado para preencher defeitos ósseos não intrínsecos à estabilidade óssea. Biocompatível, com regeneração rápida e completa eliminação em menos de 1 ano.",
    benefits: [],
    indications: [
      "Preenchimento de defeitos ósseos, fusão de coluna vertebral, gaiola intercorporal e cistos ósseos",
    ],
    specs: [
      { label: "Material", value: "Nanohidroxiapatita" },
      { label: "Apresentação", value: "Gel injetável" },
      { label: "Reabsorção", value: "Menos de 1 ano" },
    ],
    imageKeys: ["nanogel"],
  },
  {
    id: "betamix",
    slug: "betamix-gel-barreira-adesao",
    name: "Betamix® Gel Barreira de Adesão",
    category: "regeneracao-ossea",
    shortDescription:
      "Gel transparente viscoso, estéril, biocompatível e reabsorvível com Ácido Hialurônico altamente reticulado, indicado para prevenir ou reduzir a formação de aderências pós-cirúrgicas. Aplicador de precisão, 100% absorvível em 2 semanas, não pirogênico e compatível com Ressonância Magnética.",
    description:
      "Gel transparente viscoso, estéril, biocompatível e reabsorvível com Ácido Hialurônico altamente reticulado, indicado para prevenir ou reduzir a formação de aderências pós-cirúrgicas. Aplicador de precisão, 100% absorvível em 2 semanas, não pirogênico e compatível com Ressonância Magnética.",
    benefits: [],
    indications: [
      "Cirurgias de nervos periféricos, tendões e abdomino-pélvicas",
    ],
    specs: [
      { label: "Material", value: "Ácido hialurônico reticulado" },
      { label: "Apresentação", value: "Gel estéril" },
      { label: "Reabsorção", value: "Aproximadamente 2 semanas" },
    ],
    imageKeys: ["betamix"],
  },
];

export function getCatalogProduct(slug: string) {
  return catalogProducts.find((product) => product.slug === slug);
}

export function getCatalogCategory(slug: string) {
  return catalogCategories.find((category) => category.slug === slug);
}

export function getProductsByCategory(categoryId: CategoryId) {
  return catalogProducts.filter((product) => product.category === categoryId);
}

export function getCategoryById(id: CategoryId) {
  return catalogCategories.find((category) => category.id === id);
}
