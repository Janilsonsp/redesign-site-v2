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
    description:
      "Cimentos ósseos e espaçadores para artroplastias primárias e cirurgias de revisão.",
    icon: "bone",
  },
  {
    id: "artroscopia",
    slug: "artroscopia",
    name: "Artroscopia",
    shortName: "Artroscopia",
    description:
      "Instrumentais de precisão para joelho, ombro e reparos ligamentares e meniscais.",
    icon: "target",
  },
  {
    id: "cirurgia-geral",
    slug: "cirurgia-geral",
    name: "Cirurgia Geral / Bariátrica",
    shortName: "Cirurgia Geral",
    description:
      "Grampeadores, energia ultrassônica e acessos laparoscópicos para procedimentos gerais e bariátricos.",
    icon: "stethoscope",
  },
  {
    id: "regeneracao-ossea",
    slug: "regeneracao-ossea",
    name: "Regeneração Óssea",
    shortName: "Regeneração Óssea",
    description:
      "Biomateriais, substitutos ósseos e barreiras para reconstrução e reparo tecidual.",
    icon: "activity",
  },
];

export const catalogProducts: CatalogProduct[] = [
  {
    id: "easyust",
    slug: "easyust-sistema-ultrassonico",
    name: "easyUST Sistema Cirúrgico Ultrassônico",
    category: "cirurgia-geral",
    shortDescription:
      "Corte e coagulação simultâneos com controle térmico e selagem de vasos.",
    description:
      "Sistema de energia ultrassônica para dissecção, corte e coagulação em procedimentos laparoscópicos e abertos. A tecnologia atua com controle de temperatura e menor dispersão térmica, preservando os tecidos adjacentes.",
    benefits: [
      "Corte e coagulação em um único movimento",
      "Controle de temperatura e menor dano térmico",
      "Selagem de vasos até 5 mm",
      "Rotação de 360° para posicionamento ergonômico",
    ],
    indications: [
      "Cirurgia bariátrica",
      "Cirurgia torácica",
      "Cirurgia colorretal",
      "Procedimentos laparoscópicos",
    ],
    specs: [
      { label: "Tecnologia", value: "Energia ultrassônica" },
      { label: "Selagem vascular", value: "Até 5 mm" },
      { label: "Rotação", value: "360°" },
      {
        label: "Aplicações",
        value: "Bariátrica, torácica, colorretal e laparoscópica",
      },
    ],
    imageKeys: ["easyus-ultrassonico", "easyus-tesoura"],
    featured: true,
  },
  {
    id: "easyendot",
    slug: "easyendot-grampeador-universal",
    name: "easyEndoT Grampeador Universal de Corte Linear",
    category: "cirurgia-geral",
    shortDescription:
      "Grampeamento linear com articulação de 120° e preensão com uma mão.",
    description:
      "Grampeador linear cortante para procedimentos laparoscópicos, com mecanismo de preensão com uma mão, articulação de 120° e tecnologia ITASB para formação dos grampos. Disponível com ponta reta ou curva.",
    benefits: [
      "Preensão e disparo com uma mão",
      "Articulação de 120°",
      "Tecnologia ITASB para estruturação dos grampos",
      "Ponta curva para bypass e áreas de difícil acesso",
    ],
    indications: [
      "Cirurgia bariátrica",
      "Gastrectomia vertical",
      "Bypass gástrico",
      "Ressecções gástricas",
      "Procedimentos laparoscópicos",
    ],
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
    benefits: [
      "Anastomoses circulares padronizadas",
      "Unidades de carga de uso único",
      "Alturas de grampo variadas",
      "Acionamento ergonômico",
    ],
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
    benefits: [
      "Corte e grampeamento simultâneos",
      "Unidades de carga descartáveis",
      "Acionamento ergonômico",
      "Aplicação em diferentes tecidos",
    ],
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
    benefits: [
      "Ponta articulável",
      "Melhor liberdade de posicionamento",
      "Vedação para reduzir vazamento de gás",
      "Uso descartável",
    ],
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
      "Perfuração de túneis transósseos em reconstruções ligamentares.",
    description:
      "Permite ao cirurgião realizar túneis transósseos na tíbia e no fêmur em procedimentos artroscópicos. A perfuração anatômica do túnel femoral é feita sem necessidade de hiperflexão do joelho.",
    benefits: [
      "Túnel femoral sem hiperflexão do joelho",
      "Perfuração anatômica",
      "Aplicação em reconstruções ligamentares",
      "Instrumental de precisão",
    ],
    indications: ["Reconstrução ligamentar LCA/LCP", "Artroscopia de joelho"],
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
      "Cânula flexível de baixo perfil para acesso artroscópico.",
    description:
      "Design bilateral de baixo perfil que maximiza o espaço de trabalho. O material flexível evita traumas nos tecidos e a estrutura fechada com textura especial reduz o vazamento de fluidos.",
    benefits: [
      "Material flexível",
      "Baixo perfil bilateral",
      "Redução do vazamento de fluidos",
      "Maior espaço de trabalho",
    ],
    indications: ["Artroscopia de joelho e ombro", "Acesso artroscópico"],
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
      "Cânula com rosca de retenção e corpo transparente para acesso artroscópico.",
    description:
      "Estrutura fechada que reduz o vazamento de fluidos. O corpo transparente facilita a visualização e o design da rosca oferece excelente retenção na articulação, com ergonomia para fácil manuseio.",
    benefits: [
      "Rosca de retenção",
      "Corpo transparente",
      "Redução do vazamento de fluidos",
      "Ergonomia para fácil manuseio",
    ],
    indications: ["Acesso artroscópico", "Artroscopia de joelho e ombro"],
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
      "Duas suturas em uma única passagem, com agulha de nitinol e operação com uma mão.",
    description:
      "Alta eficiência para procedimentos artroscópicos: passa duas suturas em uma única etapa, com design ergonômico para operação com uma mão. A agulha de nitinol oferece controle preciso e a mandíbula apreende tecidos de até 12 mm.",
    benefits: [
      "Duas suturas em uma única passagem",
      "Operação com uma mão",
      "Agulha de nitinol para controle preciso",
      "Compatível com cânulas de 5 mm",
    ],
    indications: ["Procedimentos artroscópicos gerais", "Reparo de tecidos moles"],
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
    name: "EasyPass Passador de Sutura para Joelho",
    category: "artroscopia",
    shortDescription:
      "Passagem e captura de sutura em espaços reduzidos com portal único.",
    description:
      "Instrumento para passagem e captura de sutura em procedimentos artroscópicos do joelho, permitindo o uso de portal único e compatibilidade com fios 0# e 2-0#.",
    benefits: [
      "Passagem e captura em um único passo",
      "Uso por portal único",
      "Compatível com fios 0# e 2-0#",
      "Design ergonômico",
    ],
    indications: [
      "Sutura de menisco",
      "Reparo de tendões",
      "Procedimentos artroscópicos do joelho",
    ],
    specs: [
      { label: "Fios compatíveis", value: "0# e 2-0#" },
      { label: "Acesso", value: "Portal único" },
      { label: "Aplicação", value: "Joelho" },
    ],
    imageKeys: ["easypass-joelho"],
  },
  {
    id: "easypass-menisco",
    slug: "easypass-menisco",
    name: "Passador de Sutura para Menisco EasyPass",
    category: "artroscopia",
    shortDescription:
      "Sutura do corno posterior e da raiz do menisco com portal único.",
    description:
      "Permite passar e capturar sutura em espaços reduzidos, em um único passo, através de um único portal. Compatível com fios de sutura 0# e 2-0#.",
    benefits: [
      "Passagem e captura em um único passo",
      "Acesso por portal único",
      "Compatível com fios 0# e 2-0#",
      "Alta eficiência e versatilidade",
    ],
    indications: [
      "Sutura do corno posterior do menisco",
      "Sutura da raiz do menisco",
      "Artroscopia de joelho",
    ],
    specs: [
      { label: "Aplicação", value: "Corno posterior e raiz do menisco" },
      { label: "Fios", value: "0# e 2-0#" },
      { label: "Acesso", value: "Portal único" },
    ],
    imageKeys: ["easypass-joelho-menisco"],
  },
  {
    id: "easypass-frog",
    slug: "easypass-frog",
    name: "EasyPass Frog Passador de Sutura",
    category: "artroscopia",
    shortDescription:
      "Passador de sutura de baixo perfil para reparos meniscais.",
    description:
      "Instrumento para passagem de sutura em procedimentos artroscópicos, com design de baixo perfil e ponta que facilita a captura de tecido em espaços articulares estreitos.",
    benefits: [
      "Baixo perfil",
      "Facilidade de posicionamento",
      "Captura precisa de tecido",
      "Aplicação em artroscopia",
    ],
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
    name: "EasyPass Multi-fire Passador de Sutura",
    category: "artroscopia",
    shortDescription:
      "Passador de sutura multi-disparo para maior eficiência no reparo.",
    description:
      "Passador de sutura com sistema multi-disparo para procedimentos artroscópicos, reduzindo o número de trocas de instrumento e agilizando a passagem de suturas.",
    benefits: [
      "Múltiplos disparos",
      "Menos trocas de instrumento",
      "Agilidade no procedimento",
      "Design ergonômico",
    ],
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
      "Cimentos acrílicos para fixação óssea em artroplastias de joelho e quadril.",
    description:
      "Cimentos acrílicos para fixações ósseas com excelente resistência ao desgaste. A versão RO (alta viscosidade) é indicada para joelho e a GUN (baixa viscosidade) para quadril. Disponíveis com antibiótico gentamicina.",
    benefits: [
      "Alta resistência ao desgaste",
      "Versões para joelho e quadril",
      "Disponíveis com gentamicina",
      "Aplicação em artroplastias",
    ],
    indications: ["Artroplastia de joelho", "Artroplastia de quadril"],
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
      "Espaçadores provisórios para revisão de artroplastias infectadas.",
    description:
      "Substituem provisoriamente componentes protéticos infectados, melhoram a qualidade de vida durante o tratamento da infecção e simplificam a cirurgia de revisão. Promovem liberação eficaz de antibiótico no local.",
    benefits: [
      "Substituição provisória de componentes infectados",
      "Liberação local de antibiótico",
      "Simplificação da cirurgia de revisão",
      "Melhora da qualidade de vida durante o tratamento",
    ],
    indications: [
      "Revisão de artroplastia de joelho",
      "Revisão de artroplastia de quadril",
    ],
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
    name: "AktiBone Substituto Ósseo Bioativo",
    category: "regeneracao-ossea",
    shortDescription:
      "Substituto ósseo sintético, bioativo e reabsorvível à base de vidro bioativo 45S5.",
    description:
      "Dispositivo sintético, bioativo e reabsorvível destinado ao preenchimento de defeitos ósseos em adultos e crianças. Disponível em grânulos e putty injetável. Estimula a regeneração óssea e apresenta efeito bactericida comprovado.",
    benefits: [
      "Bioativo e reabsorvível",
      "Disponível em grânulos e putty injetável",
      "Estimula a regeneração óssea",
      "Aplicação em diferentes especialidades",
    ],
    indications: [
      "Cirurgia ortopédica",
      "Cirurgia de coluna",
      "Buco-maxilo-facial",
      "Preenchimento de defeitos ósseos e cavidades tumorais",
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
    name: "NANOGEL Substituto Ósseo Injetável",
    category: "regeneracao-ossea",
    shortDescription:
      "Gel de nanohidroxiapatita osteocondutor para preenchimento de defeitos ósseos.",
    description:
      "Material de substituição óssea em gel de nanohidroxiapatita, osteocondutor, projetado para preencher defeitos ósseos não intrínsecos à estabilidade óssea. Biocompatível, com regeneração rápida e eliminação completa em menos de um ano.",
    benefits: [
      "Gel injetável de nanohidroxiapatita",
      "Osteocondutor",
      "Biocompatível",
      "Eliminação completa em menos de 1 ano",
    ],
    indications: [
      "Preenchimento de defeitos ósseos",
      "Fusão de coluna vertebral",
      "Gaiola intercorporal",
      "Cistos ósseos",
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
    name: "Betamix Gel Barreira de Adesão",
    category: "regeneracao-ossea",
    shortDescription:
      "Gel de ácido hialurônico reticulado para prevenção de aderências pós-cirúrgicas.",
    description:
      "Gel transparente viscoso, estéril, biocompatível e reabsorvível com ácido hialurônico altamente reticulado, indicado para prevenir ou reduzir a formação de aderências pós-cirúrgicas. Aplicador de precisão, 100% absorvível em 2 semanas, não pirogênico e compatível com ressonância magnética.",
    benefits: [
      "Ácido hialurônico altamente reticulado",
      "Aplicador de precisão",
      "100% absorvível em 2 semanas",
      "Compatível com ressonância magnética",
    ],
    indications: [
      "Cirurgias de nervos periféricos",
      "Cirurgias de tendões",
      "Cirurgias abdomino-pélvicas",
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
