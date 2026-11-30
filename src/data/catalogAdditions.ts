import type { CatalogProduct } from "./catalog";

export const additionalCatalogProducts: CatalogProduct[] = [
  {
    id: "adinizer-smart-kit",
    slug: "adinizer-smart-kit",
    name: "Adinizer® Smart Kit",
    category: "regeneracao-ossea",
    shortDescription:
      "Sistema fechado para micronização mecânica de tecido adiposo, com discos de uso único de 4000 a 400 µm. Processa gordura em nanogordura, microgordura ou gel fino sem emulsificação.",
    description:
      "O Adinizer Smart Kit é um sistema para processamento mecânico e estéril de tecido adiposo. Os discos possuem bordas afiadas nos orifícios e permitem homogeneizar a gordura em diferentes tamanhos, preservando células estromais e adipócitos jovens. O processo é feito em sistema fechado, sem enzimas, em cerca de 5 a 15 minutos.",
    benefits: [],
    indications: [
      "Ortopedia regenerativa",
      "Joelho, quadril, ombro, tornozelo e pé",
      "Coluna",
      "Feridas e enxertos de tecido adiposo",
    ],
    specs: [
      { label: "Discos", value: "4000, 2400, 1200, 600 e 400 µm" },
      { label: "Processo", value: "Mecânico, não enzimático e em sistema fechado" },
      { label: "Tempo de processamento", value: "5 a 15 minutos" },
      { label: "Uso", value: "Discos de uso único" },
    ],
    imageKeys: ["adinizer-smart-kit"],
    featured: true,
  },
  {
    id: "initial-a",
    slug: "initial-a-kit-fibula-tornozelo",
    name: "Initial A™ — Kit Fíbula e Sindesmose",
    category: "traumatologia",
    shortDescription:
      "Kit estéril e de uso único para fixação de fraturas, osteotomias e pseudartroses da fíbula distal e diafisária, tíbia distal e reparação sindesmótica em adultos.",
    description:
      "O Initial A™ combina placas e parafusos em titânio com instrumentais de uso único na mesma embalagem estéril. As placas padrão e simétricas atendem fraturas simples e complexas, com ou sem lesão da sindesmose, e o sistema de bloqueio permite fixação monoaxial e poliaxial.",
    benefits: [],
    indications: [
      "Fratura da fíbula distal e diafisária",
      "Fratura da tíbia distal",
      "Osteotomias e pseudartroses",
      "Reparação sindesmótica",
    ],
    specs: [
      { label: "Kits", value: "Fíbula distal e Sindesmose" },
      { label: "Placas", value: "Padrão e simétricas, em titânio" },
      { label: "Parafusos", value: "Ø2,8 mm, Ø3,5 mm e Ø4,0 mm" },
      { label: "Bloqueio", value: "Monoaxial e poliaxial de ±10°" },
      { label: "Apresentação", value: "Estéril e de uso único" },
    ],
    imageKeys: ["kit-initial-a"],
    featured: true,
  },
  {
    id: "initial-r-xpert",
    slug: "initial-r-xpert-2-4-kit-mao-punho",
    name: "Initial R™ Xpert 2.4 — Kit Mão e Punho",
    category: "traumatologia",
    shortDescription:
      "Kit estéril de uso único para fixação de fraturas da mão e do antebraço, osteotomias e artrodeses em adultos, com placas de rádio distal e parafusos de Ø2,4 mm.",
    description:
      "O Initial R™ Xpert 2.4 reúne implantes e instrumentais estéreis para cirurgias da mão e do punho. A linha inclui 13 tipos de placas, com diferentes comprimentos, larguras e placas de borda volar para os lados esquerdo e direito, além de parafusos bloqueados e não bloqueados de Ø2,4 mm.",
    benefits: [],
    indications: [
      "Fratura da mão e do antebraço",
      "Fratura do rádio distal",
      "Osteotomias",
      "Artrodeses",
    ],
    specs: [
      { label: "Placas", value: "13 tipos, incluindo borda volar" },
      { label: "Tamanhos", value: "5 comprimentos e 3 larguras" },
      { label: "Parafusos", value: "Ø2,4 mm bloqueados e não bloqueados" },
      { label: "Fixação", value: "Monoaxial e poliaxial de ±10°" },
      { label: "Apresentação", value: "Estéril e de uso único" },
    ],
    imageKeys: ["kit-initial-r-xpert-2-4"],
    featured: true,
  },
  {
    id: "kemis",
    slug: "kemis-h1-h3-laminas-ultrassom",
    name: "Kemis® H1 e H3 — Lâminas para Liberação Guiada por Ultrassom",
    category: "ortopedia",
    shortDescription:
      "Lâminas sonovisíveis de uso único para secção de tecidos moles em compressões de nervos, tendões, músculos ou ligamentos, com possibilidade de orientação por ultrassom.",
    description:
      "Os dispositivos Kemis possuem duas lâminas com desenhos específicos: H1 para incisões de 3 a 5 mm e H3 para incisões de 7 a 15 mm. O design ergonômico protege a lâmina e permite guiar o procedimento por ultrassom, com apresentação estéril e descartável.",
    benefits: [],
    indications: [
      "Síndrome do túnel do carpo",
      "Dedo em gatilho",
      "Tenossinovite de De Quervain",
      "Epicondilite e síndrome do pronador",
      "Síndrome compartimental",
    ],
    specs: [
      { label: "Modelos", value: "Kemis H1 e Kemis H3" },
      { label: "Incisão H1", value: "3 a 5 mm" },
      { label: "Incisão H3", value: "7 a 15 mm" },
      { label: "Guia", value: "Procedimento orientado por ultrassom" },
      { label: "Apresentação", value: "Estéril e de uso único" },
    ],
    imageKeys: ["kemis-h1-h3"],
  },
  {
    id: "lavagem-pulsatil",
    slug: "sistema-lavagem-pulsatil-dafa",
    name: "Sistema de Lavagem Pulsátil DAFA",
    category: "tratamento-feridas",
    shortDescription:
      "Sistema portátil com bateria interna e duas velocidades de pulso para limpeza e desbridamento de tecidos em cirurgias ortopédicas, feridas crônicas, traumas, queimaduras e infecções.",
    description:
      "O Sistema de Lavagem Pulsátil é fornecido em estojo de PVC e embalagem cirúrgica, com pontas de pulverização em leque para lavagem de áreas extensas. O controle de fluxo possui duas velocidades de pulso e clipe de parada de água para maior controle durante o procedimento.",
    benefits: [],
    indications: [
      "Limpeza e desbridamento em cirurgias ortopédicas",
      "Feridas crônicas",
      "Lesões traumáticas",
      "Queimaduras",
      "Infecções em áreas cirúrgicas",
    ],
    specs: [
      { label: "Controle", value: "Duas velocidades de pulso: rápida e lenta" },
      { label: "Alimentação", value: "Bateria interna e sistema portátil" },
      { label: "Pontas", value: "Pulverização em leque" },
      { label: "Apresentação", value: "Estéril e de uso único" },
    ],
    imageKeys: ["lavagem-pulsatil-dafa"],
  },
  {
    id: "cleanup",
    slug: "cleanup-desbridador-irrigador-feridas",
    name: "CleanUp — Desbridador e Irrigador de Feridas",
    category: "tratamento-feridas",
    shortDescription:
      "Desbridamento aeróbico por micro pulverização com soro fisiológico e oxigênio hospitalar. Pressão ajustável de 4 a 15 psi, jato frio e uso único.",
    description:
      "O CleanUp converte soro fisiológico em microgotas para limpeza e remoção da carga bacteriana, necrótica, celular e de resíduos de feridas superficiais ou profundas. A pressão e o fluxo podem ser ajustados conforme o tipo de ferida, com jato frio e suave.",
    benefits: [],
    indications: [
      "Queimaduras e escaldaduras",
      "Feridas infectadas e pós-operatórias",
      "Úlcera do pé diabético",
      "Úlcera por pressão, venosa ou arterial",
      "Fasciíte necrosante e abscesso perianal",
    ],
    specs: [
      { label: "Microgotas", value: "5 a 100 µm" },
      { label: "Velocidade do jato", value: "Até 200 m/s" },
      { label: "Pressão", value: "4 a 15 psi, ajustável" },
      { label: "Consumo", value: "Cerca de 5 ml de soro fisiológico por minuto" },
      { label: "Apresentação", value: "Uso único e descartável" },
    ],
    imageKeys: ["cleanup-desbridador-irrigador"],
  },
  {
    id: "osteovac",
    slug: "osteovac-desbridamento-osseo",
    name: "OsteoVac — Sistema de Desbridamento Ósseo",
    category: "ortopedia",
    shortDescription:
      "Dispositivo estéril e descartável para desbridamento ósseo com aspiração de tecido infectado e tratamento de osteomielite, em tíbia, fêmur, ilíaco, calcâneo, rádio, ulna e úmero.",
    description:
      "O OsteoVac permite a remoção controlada de osso esponjoso comprometido por meio de aspiração assistida por vácuo. O sistema possui câmara translúcida com janela de visualização, haste de desobstrução e ponteira ergonômica com raspagem angular da superfície interna do osso.",
    benefits: [],
    indications: [
      "Osteomielite aguda ou crônica",
      "Necrose e infecção óssea",
      "Desbridamento de fraturas e traumas",
      "Apoio a cirurgias ortopédicas e de prótese",
      "Curetagem e biópsia de tumores e cistos",
    ],
    specs: [
      { label: "Diâmetros", value: "5 mm, 6 mm, 8 mm e 9 mm" },
      { label: "Compatibilidade", value: "Sistemas de vácuo hospitalar padrão" },
      { label: "Componentes", value: "Cânula de aspiração e haste de desobstrução" },
      { label: "Apresentação", value: "Estéril e de uso único" },
    ],
    imageKeys: ["osteovac-desbridamento-osseo"],
  },
  {
    id: "rapidlink",
    slug: "rapidlink-sistema-reparo-meniscal",
    name: "RapidLink® — Sistema de Reparo Meniscal All-Inside",
    category: "artroscopia",
    shortDescription:
      "Sistema all-inside para reparo meniscal com implantes de PEEK e fio WilSuture Ultra #2-0, nó deslizante pré-amarrado e três angulações de ponta.",
    description:
      "O RapidLink é um sistema de reparo meniscal all-inside com implantes compactos de PEEK e sutura #2-0. O nó deslizante pré-amarrado dispensa nós intra-articulares, e as pontas reta, curva 17° e curva reversa 5° facilitam o acesso às diferentes zonas do menisco. O sistema possui implantação passiva T1 e ativa T2.",
    benefits: [],
    indications: [
      "Reparo de menisco",
      "Procedimentos de transplante de aloenxerto",
      "Cirurgia artroscópica do joelho",
    ],
    specs: [
      { label: "Modelos", value: "Reto, curvo e curvo reverso 5°" },
      { label: "Implante", value: "PEEK com sutura WilSuture Ultra #2-0" },
      { label: "Técnica", value: "All-inside, com implante T1 e T2" },
      { label: "Diferencial", value: "Nó deslizante pré-amarrado" },
      { label: "Códigos", value: "800100400, 800100500 e 800100600" },
    ],
    imageKeys: [
      "rapidlink-sistema-reparo-meniscal",
      "rapidlink-sistema-reparo-meniscal-ponta",
    ],
    video: {
      src: "/video/rapidlink-meniscal-repair.mp4",
      poster: "/images/products/rapidlink-sistema-reparo-meniscal-1200.webp?v=20261130b",
      title: "RapidLink® — Sistema de Reparo Meniscal All-Inside",
      description:
        "Vídeo demonstrativo do sistema RapidLink para reparo meniscal all-inside.",
      width: 1024,
      height: 576,
    },
    featured: true,
  },
  {
    id: "twinaccord",
    slug: "twinaccord-empurrador-cortador-sutura",
    name: "TwinAccord® — Empurrador de Nó e Cortador de Sutura",
    category: "artroscopia",
    shortDescription:
      "Instrumento descartável com borda em arco e revestimento de nitreto de titânio para empurrar nós e cortar suturas #2-0 e #0 com menor trauma.",
    description:
      "O TwinAccord auxilia no empurramento do nó e no corte da sutura durante o reparo meniscal. A borda em arco e o revestimento de nitreto de titânio foram projetados para eficiência de corte e durabilidade, com menor trauma à sutura.",
    benefits: [],
    indications: [
      "Reparo meniscal",
      "Cirurgia artroscópica",
      "Procedimentos com sutura #2-0 e #0",
    ],
    specs: [
      { label: "Função", value: "Empurrador de nó e cortador de sutura" },
      { label: "Suturas", value: "#2-0 e #0" },
      { label: "Revestimento", value: "Nitreto de titânio" },
      { label: "Código", value: "810600200" },
      { label: "Apresentação", value: "Descartável" },
    ],
    imageKeys: ["twinaccord-empurrador-cortador-sutura"],
    video: {
      src: "/video/rapidlink-meniscal-repair.mp4",
      poster: "/images/products/twinaccord-empurrador-cortador-sutura-1200.webp?v=20261130b",
      title: "RapidLink® e TwinAccord® no reparo meniscal",
      description:
        "Vídeo demonstrativo do sistema RapidLink, utilizado com o apoio do TwinAccord no reparo meniscal.",
      width: 1024,
      height: 576,
    },
  },
  {
    id: "equipo-irrigacao-flosteady",
    slug: "equipo-irrigacao-flosteady-aequ10",
    name: "Equipo de Irrigação Flosteady — AEQU10",
    category: "artroscopia",
    shortDescription:
      "Equipo de irrigação compatível com Stryker Flosteady para cirurgias artroscópicas e histeroscópicas, proporcionando distensão articular e irrigação.",
    description:
      "O equipo é utilizado em conjunto com a bomba de infusão para proporcionar distensão da articulação e irrigação durante cirurgias artroscópicas e histeroscópicas, favorecendo a visibilidade e a manipulação dos instrumentais.",
    benefits: [],
    indications: [
      "Cirurgias artroscópicas",
      "Cirurgias histeroscópicas",
      "Procedimentos que exigem irrigação e distensão articular",
    ],
    specs: [
      { label: "Código", value: "AEQU10" },
      { label: "Compatibilidade", value: "Stryker Flosteady" },
      { label: "Uso", value: "Conjunto com bomba de infusão" },
    ],
    imageKeys: ["equipo-irrigacao-flosteady"],
  },
  {
    id: "neuragen",
    slug: "neuragen-guia-de-nervo",
    name: "NeuraGen® — Guia de Nervo",
    category: "coluna-neuro",
    shortDescription:
      "Tubo de colágeno tipo I absorvível para reparo de nervos periféricos, criando um conduto para o crescimento axonal em lacunas nervosas.",
    description:
      "O NeuraGen é um guia de nervo de colágeno absorvível que cria uma interface entre o nervo e o tecido circundante. O tubo fornece um conduto para o crescimento axonal através de uma lacuna nervosa e pode substituir o enxerto de nervo em intervalos curtos.",
    benefits: [],
    indications: [
      "Reparo de nervos periféricos",
      "Lacunas nervosas de curto intervalo",
      "Procedimentos de microcirurgia",
    ],
    specs: [
      { label: "Material", value: "Colágeno tipo I altamente purificado" },
      { label: "Diâmetros", value: "1,5 mm a 7 mm" },
      { label: "Comprimentos", value: "2 cm e 3 cm" },
      { label: "Reabsorção", value: "Completamente absorvível" },
      { label: "Apresentação", value: "Uso único" },
    ],
    imageKeys: ["neuragen-guia-nervo"],
  },
  {
    id: "neurawrap",
    slug: "neurawrap-protetor-de-nervo",
    name: "NeuraWrap™ — Protetor de Nervo",
    category: "coluna-neuro",
    shortDescription:
      "Implante de colágeno absorvível com fenda longitudinal para envolver e proteger nervos periféricos lesionados, resistente à compressão e não constritivo.",
    description:
      "O NeuraWrap é um protetor de nervo de colágeno absorvível com parede semipermeável e fenda longitudinal, que permite abrir o envoltório para colocação sobre o nervo lesionado. O implante permanece no local durante a fase ativa de cicatrização e é completamente absorvido.",
    benefits: [],
    indications: [
      "Proteção de nervos periféricos lesionados",
      "Neurólise",
      "Prevenção de aderências e formação de neuroma",
    ],
    specs: [
      { label: "Material", value: "Colágeno tipo I" },
      { label: "Diâmetros", value: "3 mm, 5 mm, 7 mm e 10 mm" },
      { label: "Comprimentos", value: "2 cm e 4 cm" },
      { label: "Estrutura", value: "Fenda longitudinal e membrana semipermeável" },
      { label: "Apresentação", value: "Uso único" },
    ],
    imageKeys: ["neurawrap-protetor-nervo"],
  },
  {
    id: "kit-vertebroplastia",
    slug: "kit-vertebroplastia-dafa",
    name: "Kit para Vertebroplastia DAFA",
    category: "coluna-neuro",
    shortDescription:
      "Kit estéril para vertebroplastia com cânula, agulha de biópsia, seringa de alta pressão, tubo de conexão, cuba, espátula e conector Luer Lock.",
    description:
      "O Kit de Vertebroplastia reúne os componentes necessários para o procedimento, incluindo cânula de vertebroplastia, agulha para biópsia histológica, seringa com rosca para alta pressão, tubo de conexão, cuba, espátula plástica e conector Luer Lock.",
    benefits: [],
    indications: ["Tratamento de fraturas por compressão vertebral"],
    specs: [
      { label: "Modelos", value: "Unilateral e bilateral 9G/15 cm" },
      { label: "Material", value: "Aço inoxidável AISI 304" },
      { label: "Conexão", value: "Luer Lock" },
      { label: "Apresentação", value: "Estéril, apirogênico e livre de látex" },
    ],
    imageKeys: ["kit-vertebroplastia-dafa", "kit-vertebroplastia-dafa-cuba"],
  },
  {
    id: "kit-discografia",
    slug: "kit-discografia-exact-disk-dafa",
    name: "Kit de Discografia Exact Disk DAFA",
    category: "coluna-neuro",
    shortDescription:
      "Kit com cânula guia, introdutora, insuflador mecânico de alta pressão, torneira de 3 vias e conector Luer Lock para avaliação intradiscal.",
    description:
      "O Kit de Discografia Exact Disk permite identificar doenças degenerativas e danos estruturais nos discos intervertebrais por meio do escape de contraste. A composição inclui cânula guia, cânula introdutora, insuflador mecânico de alta pressão com sistema de leitura, torneira de 3 vias e conector Luer Lock.",
    benefits: [],
    indications: [
      "Avaliação de discos intervertebrais",
      "Indicação de procedimentos minimamente invasivos intradiscais",
      "Discoanalgesia",
    ],
    specs: [
      { label: "Cânula", value: "150 mm" },
      { label: "Conexão", value: "Luer Lock" },
      { label: "Componentes", value: "Cânula guia, introdutora e insuflador" },
      { label: "Apresentação", value: "Estéril e de uso único" },
    ],
    imageKeys: ["kit-discografia-exact-disk-dafa"],
  },
  {
    id: "cimento-subiton-vtp",
    slug: "cimento-osseo-subiton-vtp",
    name: "Cimento Ósseo Subiton VTP",
    category: "coluna-neuro",
    shortDescription:
      "Cimento acrílico para vertebroplastia com baixa temperatura de polimerização, alta radiopacidade e 40% de sulfato de bário.",
    description:
      "O Subiton VTP é um cimento ósseo acrílico desenvolvido para vertebroplastia, com baixa temperatura de polimerização e alta radiopacidade. A baixa viscosidade inicial facilita o preenchimento dos dispositivos, e o longo tempo de trabalho permite manuseio seguro durante o procedimento.",
    benefits: [],
    indications: [
      "Preenchimento de corpos vertebrais com osteoporose",
      "Infiltrações tumorais benignas ou malignas",
      "Malformações vasculares",
      "Casos selecionados de trauma",
    ],
    specs: [
      { label: "Código", value: "880806" },
      { label: "Composição", value: "40% de sulfato de bário" },
      { label: "Viscosidade", value: "Baixa viscosidade inicial" },
      { label: "Trabalho", value: "Longo tempo de trabalho" },
      { label: "Apresentação", value: "Estéril" },
    ],
    imageKeys: ["cimento-osseo-subiton-vtp", "cimento-osseo-subiton-vtp-po"],
  },
  {
    id: "kit-cifoplastia",
    slug: "kit-cifoplastia-dafa",
    name: "Kit de Cifoplastia DAFA",
    category: "coluna-neuro",
    shortDescription:
      "Sistema com balões, manômetros, cânulas e seringa de vácuo para estabilização de fraturas vertebrais e restauração da altura do corpo vertebral.",
    description:
      "O Kit de Cifoplastia é composto por dois manômetros analógicos, dois balões de alta resistência, cânulas de acesso e dilatadoras, fios guia, agulha para biópsia, mandril de ponta helicoidal e seringa de vácuo com travamento automático. O procedimento cria espaço para aplicação do cimento ósseo e auxilia na correção de deformidades.",
    benefits: [],
    indications: [
      "Correção de deformidades vertebrais",
      "Restauração da altura do corpo vertebral",
    ],
    specs: [
      { label: "Modelos", value: "Cifoplastia 10 mm e 15 mm" },
      { label: "Componentes", value: "Balões, manômetros, cânulas e fios guia" },
      { label: "Seringa", value: "Vácuo com travamento automático" },
      { label: "Apresentação", value: "Estéril, apirogênico e livre de látex" },
    ],
    imageKeys: ["kit-cifoplastia-dafa", "kit-cifoplastia-dafa-agulha"],
  },
  {
    id: "kit-biopsia-vertebral",
    slug: "kit-biopsia-vertebral-dafa",
    name: "Kit de Biópsia Vertebral DAFA",
    category: "coluna-neuro",
    shortDescription:
      "Kit com cânula ETR para coleta de tecido ósseo ou medular em pacientes com tumor ou infecção vertebral, para avaliação citológica e histológica.",
    description:
      "O Kit de Biópsia Vertebral é indicado para coleta de material ósseo ou medular em pacientes com tumor ou infecção vertebral. A cânula ETR proporciona coleta rápida e minimamente invasiva, sem operação de desvio dolorosa.",
    benefits: [],
    indications: ["Biópsia vertebral", "Avaliação citológica e histológica"],
    specs: [
      { label: "Cânula", value: "ETR" },
      { label: "Abordagem", value: "Minimamente invasiva" },
      { label: "Apresentação", value: "Estéril e de uso único" },
    ],
    imageKeys: ["kit-biopsia-vertebral-dafa"],
  },
  {
    id: "kit-aspiracao-irrigacao",
    slug: "kit-aspiracao-irrigacao-cirurgica-dafa",
    name: "Kit de Aspiração e Irrigação Cirúrgica DAFA",
    category: "coluna-neuro",
    shortDescription:
      "Sistema descartável auto-limpante com sonda interna para aspiração e irrigação em cirurgias de crânio, coluna e hipófise.",
    description:
      "O Kit de Aspiração Cirúrgica com Sistema de Irrigação é um dispositivo descartável de aspiração auto-limpante. A sonda interna, quando acionada, remove resíduos dentro do dispositivo e permite que o procedimento continue sem interrupções.",
    benefits: [],
    indications: ["Cirurgias de crânio", "Cirurgias de coluna", "Cirurgias de hipófise"],
    specs: [
      { label: "Modelos", value: "2,0 x 130 mm e 4,0 x 130 mm" },
      { label: "Tubo", value: "Flexível" },
      { label: "Apresentação", value: "Estéril, apirogênico e livre de látex" },
    ],
    imageKeys: [
      "kit-aspiracao-irrigacao-cirurgica-dafa",
      "kit-aspiracao-irrigacao-cirurgica-dafa-tubo",
    ],
  },
  {
    id: "lamina-pro-cut",
    slug: "lamina-pro-cut-dafa",
    name: "Lâmina Pró-Cut DAFA",
    category: "coluna-neuro",
    shortDescription:
      "Lâmina descartável de aço inoxidável para cortes precisos em cirurgia aberta e endoscópica da base do crânio, disponível reta e angulada.",
    description:
      "A Lâmina Pró-Cut é uma ferramenta para cortes precisos e delicados em áreas de precisão absoluta. É indicada para cirurgia aberta e endoscópica da base do crânio, com lâminas de 3,2 mm reta ou angulada.",
    benefits: [],
    indications: [
      "Microcirurgias neurológicas",
      "Discectomias",
      "Ressecção de tumores",
      "Tratamento de aneurismas e AVMs",
      "Descompressões microvasculares e dissecção de nervos e vasos",
    ],
    specs: [
      { label: "Modelos", value: "3,2 mm reta e 3,2 mm angulada" },
      { label: "Material", value: "Aço inoxidável de alto padrão" },
      { label: "Esterilização", value: "Radiação gama" },
      { label: "Apresentação", value: "Estéril e de uso único" },
    ],
    imageKeys: ["lamina-pro-cut-dafa"],
  },
  {
    id: "pontas-piezo-volmed",
    slug: "pontas-de-piezo-volmed",
    name: "Pontas de Piezo Volmed",
    category: "ortopedia",
    shortDescription:
      "Família de insertos de aço inoxidável para aparelhos de micro vibração ultrassônica, destinados a cortar, perfurar, descascar e polir ossos e tecidos rígidos.",
    description:
      "As Pontas de Piezo Volmed são insertos utilizados com aparelhos de micro vibração ultrassônica. São fornecidas estéreis por óxido de etileno, recomendadas para uso único e compatíveis com equipamentos Mectron, NSK, Woodpecker e SATELEC.",
    benefits: [],
    indications: [
      "Osteotomias e cortes ósseos",
      "Cirurgia maxilofacial",
      "Otorrinolaringologia",
      "Extração de enxertos ósseos",
    ],
    specs: [
      { label: "Material", value: "Aço inoxidável AISI 420B" },
      { label: "Compatibilidade", value: "MECTRON, NSK, Woodpecker e SATELEC" },
      { label: "Esterilização", value: "Óxido de etileno (ETO)" },
      { label: "Apresentação", value: "Uso único" },
      {
        label: "Modelos",
        value: "US1, US1L, US1R, US2, US5, US6, US6L, US6R, USN3, USN4, BS1, UL1-4, UP6, US9 e USN7/8",
      },
    ],
    imageKeys: ["pontas-piezo-volmed"],
  },
  {
    id: "canulas-inovo",
    slug: "canulas-inovo-bloqueio-radiofrequencia",
    name: "Cânulas Inovo para Bloqueio e Radiofrequência",
    category: "controle-dor",
    shortDescription:
      "Linha de cânulas e introdutores para bloqueio de dor, radiofrequência, rizotomia e injeção, com modelos retos e curvos e diferentes comprimentos e calibres.",
    description:
      "O portfólio reúne introdutores canulados, agulhas para bloqueio, cânulas para radiofrequência, rizotomia e injeção. Os modelos incluem pontas retas e curvas, diferentes comprimentos e calibres, para procedimentos guiados por ultrassom ou fluoroscopia.",
    benefits: [],
    indications: [
      "Bloqueio de nervos periféricos e facetários",
      "Bloqueio transforaminal",
      "Radiofrequência",
      "Rizotomia",
      "Injeção de anestésico",
    ],
    specs: [
      { label: "Introdutores", value: "XEPRF TOP 60, 100 e 150 mm" },
      { label: "Kits", value: "Evo Human e Evo Plus" },
      { label: "Cânulas RF", value: "Retas e curvas, com diferentes comprimentos" },
      { label: "Aplicações", value: "Bloqueio, radiofrequência, rizotomia e injeção" },
      { label: "Apresentação", value: "Estéril e de uso único" },
    ],
    imageKeys: ["canulas-inovo-bloqueio-radiofrequencia"],
  },
];
