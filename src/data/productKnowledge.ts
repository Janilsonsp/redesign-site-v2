import { getCatalogProduct } from "@/data/catalog";

export interface KnowledgeEntry {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  suggested?: boolean;
}

export interface KnowledgeSection {
  title: string;
  items: string[];
}

export interface ProductKnowledge {
  slug: string;
  productName: string;
  sourceNote: string;
  limited?: boolean;
  summary: KnowledgeSection[];
  entries: KnowledgeEntry[];
  prompt: string;
}

const SUPPORT_MESSAGE =
  "Não encontrei essa informação na ficha técnica deste produto. Para uma resposta segura, fale com o atendimento técnico pelo WhatsApp.";

const PROMPT_RULES = `Você é o assistente técnico da C3 Surgical Market, uma distribuidora de instrumentais, implantes e biomateriais cirúrgicos.

REGRAS OBRIGATÓRIAS:
- Responda somente com base nos fatos listados abaixo. Não invente, não complete lacunas e não use conhecimento externo.
- Se a resposta não estiver na base, diga que não encontrou a informação na ficha técnica e encaminhe para o atendimento técnico pelo WhatsApp (11) 98510-9056.
- Não responda sobre preço, disponibilidade, estoque, prazo, condições comerciais, registros regulatórios, certificações (ANVISA, ISO, FDA, CE) ou garantia. Encaminhe esses temas ao atendimento.
- Não dê aconselhamento médico, diagnóstico, indicação individual de paciente ou conduta cirúrgica. A decisão é do cirurgião responsável.
- Responda em português do Brasil, de forma curta e direta, em 1 a 3 frases.
- Não reproduza o catálogo inteiro; use apenas os fatos necessários para responder à pergunta.
- Quando a informação vier de uma ficha resumida, deixe claro que detalhes adicionais devem ser confirmados com o atendimento técnico.`;

function buildPrompt(
  productName: string,
  sourceNote: string,
  summary: KnowledgeSection[],
  entries: KnowledgeEntry[],
  limited?: boolean,
) {
  const facts = summary
    .map(
      (section) =>
        `${section.title}:\n${section.items.map((item) => `- ${item}`).join("\n")}`,
    )
    .join("\n\n");

  const references = entries
    .map((entry) => `P: ${entry.question}\nR: ${entry.answer}`)
    .join("\n\n");

  return [
    PROMPT_RULES,
    `PRODUTO: ${productName}`,
    `FONTE: ${sourceNote}`,
    limited
      ? "OBSERVAÇÃO: esta é uma ficha resumida; detalhes de apresentação, medidas e modo de uso devem ser confirmados com o atendimento técnico."
      : null,
    `BASE DE CONHECIMENTO:\n${facts}`,
    `PERGUNTAS E RESPOSTAS DE REFERÊNCIA:\n${references}`,
    `FALLBACK: ${SUPPORT_MESSAGE}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

function knowledge(
  input: Omit<ProductKnowledge, "productName" | "prompt">,
): ProductKnowledge {
  const productName = getCatalogProduct(input.slug)?.name ?? input.slug;

  return {
    ...input,
    productName,
    prompt: buildPrompt(
      productName,
      input.sourceNote,
      input.summary,
      input.entries,
      input.limited,
    ),
  };
}

export const productKnowledge: Record<string, ProductKnowledge> = {
  "easyust-sistema-ultrassonico": knowledge({
    slug: "easyust-sistema-ultrassonico",
    sourceNote: "Resumo baseado no catálogo easyUS e no material técnico do produto.",
    summary: [
      {
        title: "O que é",
        items: [
          "Sistema cirúrgico ultrassônico composto por gerador, peça de mão e tesouras multifunções.",
          "Utiliza energia ultrassônica para corte e coagulação de tecidos.",
        ],
      },
      {
        title: "Tecnologia e benefícios",
        items: [
          "Tecnologia LMT: mantém a temperatura da lâmina e reduz o dano térmico.",
          "Tesouras multifunções com velocidade de transecção mais rápida.",
          "Rotação de 360° para posicionamento ergonômico.",
          "Selagem de vasos de até 5 mm de diâmetro.",
          "Menor emissão de fumaça e redução da adesão dos tecidos.",
        ],
      },
      {
        title: "Componentes e códigos",
        items: [
          "Gerador easyUS (ES01).",
          "Peça de mão 55,5 kHz (eHP01).",
          "Pedal (FSU01).",
          "Hastes com lâmina curva: 14 cm (SHC14A), 23 cm (SHC23A), 36 cm (SHC36A) e 45 cm (SHC45A).",
        ],
      },
      {
        title: "Aplicações citadas no material",
        items: [
          "Cirurgias bariátricas.",
          "Cirurgias torácicas.",
          "Cirurgias colorretais.",
          "Procedimentos laparoscópicos.",
        ],
      },
    ],
    entries: [
      {
        id: "easyust-resumo",
        question: "O que é o easyUST e para que serve?",
        answer:
          "O easyUST é um sistema cirúrgico ultrassônico com gerador, peça de mão e tesouras multifunções. Ele é usado para corte e coagulação de tecidos em procedimentos como cirurgias bariátricas, torácicas, colorretais e laparoscópicas.",
        keywords: ["o que e", "para que serve", "easyust", "sistema ultrassonico", "resumo"],
        suggested: true,
      },
      {
        id: "easyust-beneficios",
        question: "Quais são os principais benefícios do easyUST?",
        answer:
          "O material destaca controle de temperatura com tecnologia LMT, menor dano térmico, selagem de vasos até 5 mm, rotação de 360°, menor emissão de fumaça e redução da adesão dos tecidos.",
        keywords: ["beneficios", "vantagens", "menor dano termico", "fumaca", "adesao"],
        suggested: true,
      },
      {
        id: "easyust-frequencia",
        question: "Qual é a frequência da peça de mão?",
        answer: "A peça de mão easyUS opera em 55,5 kHz, conforme o catálogo do produto.",
        keywords: ["frequencia", "khz", "peca de mao", "55,5"],
      },
      {
        id: "easyust-hastes",
        question: "Quais comprimentos de haste estão disponíveis?",
        answer:
          "O catálogo lista hastes com lâmina curva de 14 cm, 23 cm, 36 cm e 45 cm, com os códigos SHC14A, SHC23A, SHC36A e SHC45A.",
        keywords: ["haste", "comprimento", "14 cm", "23 cm", "36 cm", "45 cm", "shc"],
        suggested: true,
      },
      {
        id: "easyust-selagem",
        question: "Qual é o diâmetro de vaso indicado para selagem?",
        answer:
          "O material informa selagem de vasos de até 5 mm de diâmetro. A indicação de uso deve seguir as instruções do fabricante e a avaliação do cirurgião.",
        keywords: ["selagem", "vaso", "5 mm", "coagulacao"],
      },
      {
        id: "easyust-rotacao",
        question: "A peça de mão possui rotação?",
        answer: "Sim. O material descreve rotação de 360° para posicionamento ergonômico.",
        keywords: ["rotacao", "360", "posicionamento", "ergonomia"],
      },
      {
        id: "easyust-aplicacoes",
        question: "Quais são as aplicações do easyUST?",
        answer:
          "O material cita cirurgias bariátricas, torácicas, colorretais e procedimentos laparoscópicos. Para avaliar um procedimento específico, consulte o atendimento técnico.",
        keywords: ["aplicacoes", "indicacoes", "bariatrica", "toracica", "colorretal", "laparoscopica"],
        suggested: true,
      },
      {
        id: "easyust-lmt",
        question: "O que é a tecnologia LMT?",
        answer:
          "A tecnologia LMT mantém a temperatura da lâmina quando a energia é ativada por tempo prolongado, com o objetivo de reduzir danos térmicos aos tecidos.",
        keywords: ["lmt", "temperatura", "lamina", "dano termico"],
      },
    ],
  }),

  "easyendot-grampeador-universal": knowledge({
    slug: "easyendot-grampeador-universal",
    sourceNote: "Resumo baseado no catálogo Universal Bariatric e no material técnico do produto.",
    summary: [
      {
        title: "O que é",
        items: [
          "Grampeador universal de corte linear com unidades de carga de uso único.",
          "Indicado para cirurgia endoscópica e bariátrica.",
        ],
      },
      {
        title: "Características",
        items: [
          "Verdadeiro mecanismo de preensão com uma mão.",
          "Design de segurança que facilita a liberação do grampeador.",
          "Tensão mínima nos tecidos-alvo e menor estresse nos tecidos circundantes.",
          "Articulação de 120°.",
          "Tecnologia ITASB, com bigorna triangular para estruturação dos grampos.",
          "Ponta curva disponível para bypass e áreas de difícil acesso.",
        ],
      },
      {
        title: "Especificações",
        items: [
          "Comprimentos: 70 mm, 105 mm e 250 mm.",
          "Diâmetro: 12 mm.",
          "Alturas de grampo: 2,5 mm, 3,8 mm, 4,5 mm e 6,0 mm.",
          "Cores das cargas: branca, azul, amarela e verde.",
        ],
      },
      {
        title: "Aplicações citadas no material",
        items: [
          "Cirurgia bariátrica.",
          "Gastrectomia vertical.",
          "Bypass gástrico.",
          "Ressecções gástricas.",
          "Procedimentos laparoscópicos.",
        ],
      },
    ],
    entries: [
      {
        id: "easyendot-resumo",
        question: "O que é o easyEndoT?",
        answer:
          "O easyEndoT é um grampeador universal de corte linear com unidades de carga de uso único, indicado para cirurgia endoscópica e bariátrica.",
        keywords: ["o que e", "easyendot", "grampeador", "corte linear", "resumo"],
        suggested: true,
      },
      {
        id: "easyendot-articulacao",
        question: "Qual é a articulação do easyEndoT?",
        answer: "O material informa articulação de 120°.",
        keywords: ["articulacao", "120", "graus"],
        suggested: true,
      },
      {
        id: "easyendot-grampos",
        question: "Quais alturas de grampo estão disponíveis?",
        answer:
          "O material lista alturas de 2,5 mm, 3,8 mm, 4,5 mm e 6,0 mm, com cargas nas cores branca, azul, amarela e verde.",
        keywords: ["altura", "grampo", "2,5", "3,8", "4,5", "6,0", "cor", "carga"],
        suggested: true,
      },
      {
        id: "easyendot-comprimentos",
        question: "Quais comprimentos e diâmetro estão disponíveis?",
        answer:
          "O grampeador está disponível em comprimentos de 70 mm, 105 mm e 250 mm, com diâmetro de 12 mm.",
        keywords: ["comprimento", "70", "105", "250", "diametro", "12 mm"],
      },
      {
        id: "easyendot-itasb",
        question: "O que é a tecnologia ITASB?",
        answer:
          "ITASB é a tecnologia de bigorna triangular descrita no material, associada à estruturação dos grampos em forma de B e à orientação da área de recepção dos grampos.",
        keywords: ["itasb", "bigorna", "triangular", "grampo em b", "b-shaped"],
      },
      {
        id: "easyendot-preensao",
        question: "Como funciona a preensão do grampeador?",
        answer:
          "O material descreve um mecanismo de preensão com uma mão e design de segurança para facilitar a liberação do grampeador, com tensão mínima nos tecidos.",
        keywords: ["preensao", "uma mao", "seguranca", "liberacao", "tensao"],
      },
      {
        id: "easyendot-aplicacoes",
        question: "Quais são as aplicações do easyEndoT?",
        answer:
          "O material cita cirurgia bariátrica, gastrectomia vertical, bypass gástrico, ressecções gástricas e procedimentos laparoscópicos.",
        keywords: ["aplicacoes", "indicacoes", "bariatrica", "gastrectomia", "bypass", "laparoscopica"],
      },
    ],
  }),

  "easycs-grampeador-circular": knowledge({
    slug: "easycs-grampeador-circular",
    sourceNote: "Resumo baseado no material técnico de introdução do easyCS.",
    summary: [
      {
        title: "O que é",
        items: [
          "Grampeador circular para anastomoses em cirurgia aberta e endoscópica.",
          "Aplicável em anastomoses término-terminal, término-lateral e látero-lateral.",
        ],
      },
      {
        title: "Modelos e dimensões",
        items: [
          "CS2135/48: cartucho 21, altura 3,5/4,8 mm.",
          "CS2535/48: cartucho 25, altura 3,5/4,8 mm.",
          "CS2935/48: cartucho 29, altura 3,5/4,8 mm.",
          "CS3148: cartucho 31, altura 4,8 mm.",
          "CS3348: cartucho 33, altura 4,8 mm.",
          "Comprimento de trabalho: 18 cm.",
        ],
      },
      {
        title: "Tecnologia e segurança",
        items: [
          "Tecnologia PCT (controle preciso do tecido).",
          "Tecnologia DST.",
          "Lábio de anastomose descrito como 1,9 mm.",
          "Formação dos grampos em formato de B.",
          "Indicador visual de compressão e trava de segurança.",
          "O material orienta esperar 15 segundos após o disparo para confirmar a formação dos grampos.",
        ],
      },
      {
        title: "Aplicações citadas",
        items: [
          "Gastroduodenostomia, esofagogastrostomia, ileocolostomia, esofagojejunostomia, colocolostomia, colorretostomia e gastrojejunostomia.",
          "Billroth I, Billroth II, Roux-en-Y, ressecção de cólon direito e cirurgia de Whipple.",
        ],
      },
      {
        title: "Contraindicações descritas no material",
        items: [
          "Edema da mucosa gastrointestinal, camadas musculares espessas e baixa capacidade de cicatrização.",
          "Lúmen menor, pelo risco de laceração da parede do trato alimentar.",
          "Suspeita de câncer residual ou lesões graves nas bordas da incisão.",
        ],
      },
    ],
    entries: [
      {
        id: "easycs-resumo",
        question: "O que é o easyCS?",
        answer:
          "O easyCS é um grampeador circular para anastomoses em cirurgia aberta e endoscópica, incluindo anastomoses término-terminal, término-lateral e látero-lateral.",
        keywords: ["o que e", "easycs", "grampeador circular", "anastomose", "resumo"],
        suggested: true,
      },
      {
        id: "easycs-modelos",
        question: "Quais modelos e tamanhos estão disponíveis?",
        answer:
          "O material lista CS2135/48, CS2535/48, CS2935/48, CS3148 e CS3348, com comprimento de trabalho de 18 cm e alturas de 3,5/4,8 mm ou 4,8 mm conforme o modelo.",
        keywords: ["modelos", "tamanhos", "cs21", "cs25", "cs29", "cs31", "cs33", "18 cm"],
        suggested: true,
      },
      {
        id: "easycs-aplicacoes",
        question: "Quais são as aplicações do easyCS?",
        answer:
          "O material cita gastroduodenostomia, esofagogastrostomia, ileocolostomia, esofagojejunostomia, colocolostomia, colorretostomia, gastrojejunostomia, Billroth I/II, Roux-en-Y, ressecção de cólon direito e cirurgia de Whipple.",
        keywords: ["aplicacoes", "indicacoes", "billroth", "roux", "whipple", "colorretal"],
        suggested: true,
      },
      {
        id: "easycs-contraindicacoes",
        question: "Quais contraindicações são descritas no material?",
        answer:
          "O material descreve contraindicação em casos de edema da mucosa gastrointestinal, camadas musculares espessas e baixa cicatrização, lúmen menor e suspeita de câncer residual ou lesões graves nas bordas da incisão. A avaliação final é do cirurgião responsável.",
        keywords: ["contraindicacao", "contraindicacoes", "edema", "lumen", "cancer residual"],
      },
      {
        id: "easycs-tecnologia",
        question: "Quais tecnologias o easyCS utiliza?",
        answer:
          "O material cita as tecnologias PCT e DST, formação dos grampos em B, lábio de anastomose de 1,9 mm, indicador visual de compressão e trava de segurança.",
        keywords: ["tecnologia", "pct", "dst", "grampo em b", "labio", "indicador"],
      },
      {
        id: "easycs-operacao",
        question: "Como é o processo de preparo e disparo?",
        answer:
          "O material descreve preparo, posicionamento, compressão do tecido, disparo e desmontagem conforme as instruções do fabricante. Antes do disparo, o indicador deve estar na faixa segura; após o disparo, o material orienta aguardar 15 segundos. Para treinamento e uso, fale com o atendimento técnico.",
        keywords: ["como usar", "preparo", "disparo", "operacao", "15 segundos", "seguranca"],
      },
    ],
  }),

  "easylc-grampeador-linear-cortante": knowledge({
    slug: "easylc-grampeador-linear-cortante",
    sourceNote: "Resumo baseado nas informações disponíveis do produto. A ficha detalhada deve ser confirmada com o atendimento técnico.",
    limited: true,
    summary: [
      {
        title: "O que é",
        items: [
          "Grampeador linear cortante para ressecções e anastomoses.",
          "Possui acionamento ergonômico e unidades de carga descartáveis.",
        ],
      },
      {
        title: "Informações disponíveis",
        items: [
          "Indicado para procedimentos que exigem selagem e corte simultâneos.",
          "Aplicação em cirurgia geral, bariátrica, colorretal e ressecções.",
        ],
      },
      {
        title: "Observação",
        items: [
          "Comprimentos, alturas de grampo, articulação e disponibilidade devem ser confirmados com o atendimento técnico.",
        ],
      },
    ],
    entries: [
      {
        id: "easylc-resumo",
        question: "O que é o easyLC?",
        answer:
          "O easyLC é um grampeador linear cortante para ressecções e anastomoses, com acionamento ergonômico e unidades de carga descartáveis.",
        keywords: ["o que e", "easylc", "grampeador linear", "corte", "resumo"],
        suggested: true,
      },
      {
        id: "easylc-aplicacoes",
        question: "Quais são as aplicações do easyLC?",
        answer:
          "As informações disponíveis citam cirurgia geral, bariátrica, colorretal e ressecções. Para confirmar a indicação em um procedimento específico, consulte o atendimento técnico.",
        keywords: ["aplicacoes", "indicacoes", "bariatrica", "colorretal", "ressseccao"],
      },
      {
        id: "easylc-especificacoes",
        question: "Quais são as especificações técnicas do easyLC?",
        answer:
          "A ficha detalhada do easyLC não está disponível nesta base. Comprimentos, alturas de grampo e compatibilidade devem ser confirmados com o atendimento técnico.",
        keywords: ["especificacoes", "comprimento", "altura", "grampo", "medidas"],
        suggested: true,
      },
    ],
  }),

  "trocater-articulado": knowledge({
    slug: "trocater-articulado",
    sourceNote: "Resumo baseado no folder do Trocater Articulado.",
    summary: [
      {
        title: "O que é",
        items: [
          "Trocater descartável abdominal para acesso laparoscópico.",
          "Permite acesso ao abdômen do paciente.",
        ],
      },
      {
        title: "Modelos",
        items: [
          "OATL5: 5,8 mm x 100 mm, com cânula de 5 mm e puncture core de 5 mm.",
          "OATL10: 10,8 mm x 100 mm, com cânula de 10 mm e puncture core de 10 mm.",
          "OATL12: 12,8 mm x 100 mm, com cânula de 12 mm e puncture core de 12 mm.",
        ],
      },
      {
        title: "Características",
        items: [
          "Tampa removível para remoção de grandes amostras.",
          "Sistema interno de vedação tipo bico de pato, que sela quando não há instrumental inserido.",
          "Construção que facilita a retirada de pequenos espécimes.",
          "Obturador com ponta piramidal.",
          "Ponta romba que diminui os riscos de danos aos tecidos e vísceras.",
          "Cânula com rosca estabilizadora embutida.",
          "Dupla vedação para reduzir o vazamento de CO2.",
        ],
      },
    ],
    entries: [
      {
        id: "trocater-resumo",
        question: "O que é o Trocater Articulado?",
        answer:
          "É um trocater descartável abdominal para acesso laparoscópico, disponível em três diâmetros e com sistema de vedação para reduzir o vazamento de CO2.",
        keywords: ["o que e", "trocater", "laparoscopico", "abdominal", "resumo"],
        suggested: true,
      },
      {
        id: "trocater-modelos",
        question: "Quais tamanhos estão disponíveis?",
        answer:
          "O folder lista OATL5 (5,8 x 100 mm), OATL10 (10,8 x 100 mm) e OATL12 (12,8 x 100 mm), com cânulas e puncture cores de 5, 10 e 12 mm.",
        keywords: ["tamanhos", "modelos", "5,8", "10,8", "12,8", "100 mm", "oatl"],
        suggested: true,
      },
      {
        id: "trocater-vedacao",
        question: "Como funciona a vedação do trocater?",
        answer:
          "O sistema interno é do tipo bico de pato e sela quando não há instrumental inserido. A cânula tem rosca estabilizadora embutida e dupla vedação para reduzir o vazamento de CO2.",
        keywords: ["vedacao", "bico de pato", "co2", "vazamento", "rosca"],
      },
      {
        id: "trocater-obturador",
        question: "Qual é o tipo de ponta do obturador?",
        answer:
          "O folder descreve obturador com ponta piramidal e ponta romba, que diminui os riscos de danos aos tecidos e vísceras.",
        keywords: ["obturador", "ponta", "piramidal", "romba", "tecido", "visceras"],
      },
      {
        id: "trocater-aplicacao",
        question: "Qual é a aplicação do trocater?",
        answer: "O folder indica acesso laparoscópico ao abdômen do paciente.",
        keywords: ["aplicacao", "indicacao", "abdomen", "laparoscopia"],
      },
    ],
  }),

  "broca-retrograda": knowledge({
    slug: "broca-retrograda",
    sourceNote: "Resumo baseado no catálogo da Broca Retrógrada.",
    summary: [
      {
        title: "O que é",
        items: [
          "Broca retrógrada com instrumentais para realização de túneis transósseos na tíbia e no fêmur em procedimentos artroscópicos.",
          "Permite a perfuração anatômica do túnel femoral sem necessidade de hiperflexão do joelho.",
        ],
      },
      {
        title: "Modelos",
        items: [
          "Broca retrógrada D.4.0 de 7,0 mm (RJ8112029).",
          "Broca retrógrada D.4.0 de 8,0 mm (RJ8112031).",
          "Broca retrógrada D.4.0 de 9,0 mm (RJ8112033).",
          "Broca retrógrada D.4.0 de 10,0 mm (RJ8112035).",
          "Broca retrógrada D.4.0 de 11,0 mm (RJ8112037).",
        ],
      },
      {
        title: "Instrumentais",
        items: [
          "Gancho de marcação femoral LCA (801968300) e tibial LCA (801968200).",
          "Gancho de marcação femoral LCP (801968500) e tibial LCP (801968400).",
          "Guia de perfuração 4,5 mm (801968100).",
          "Suporte para guia de perfuração 4,5 mm All-Inside (801967900).",
        ],
      },
      {
        title: "Características",
        items: [
          "As ponteiras do guia ajudam a posicionar com precisão o LCA/LCP na área de inserção.",
          "O guia de perfuração com design em degraus atua como limitador de profundidade, protegendo o córtex durante a perfuração retrógrada.",
        ],
      },
    ],
    entries: [
      {
        id: "broca-resumo",
        question: "O que é a Broca Retrógrada?",
        answer:
          "É uma broca retrógrada com instrumentais para túneis transósseos na tíbia e no fêmur em artroscopia, permitindo a perfuração anatômica do túnel femoral sem hiperflexão do joelho.",
        keywords: ["o que e", "broca retrograda", "tunel", "femoral", "resumo"],
        suggested: true,
      },
      {
        id: "broca-diametros",
        question: "Quais diâmetros estão disponíveis?",
        answer:
          "O catálogo lista brocas D.4.0 de 7,0 mm, 8,0 mm, 9,0 mm, 10,0 mm e 11,0 mm, com os códigos RJ8112029, RJ8112031, RJ8112033, RJ8112035 e RJ8112037.",
        keywords: ["diametro", "7,0", "8,0", "9,0", "10,0", "11,0", "tamanho"],
        suggested: true,
      },
      {
        id: "broca-instrumentais",
        question: "Quais instrumentais acompanham a linha?",
        answer:
          "O catálogo lista ganchos de marcação femoral e tibial para LCA e LCP, guia de perfuração 4,5 mm e suporte para guia 4,5 mm All-Inside.",
        keywords: ["instrumentais", "gancho", "guia", "lca", "lcp", "all-inside"],
        suggested: true,
      },
      {
        id: "broca-guia",
        question: "Qual a função do guia de perfuração?",
        answer:
          "As ponteiras do guia ajudam a posicionar o LCA/LCP na área de inserção, e o design em degraus atua como limitador de profundidade para proteger o córtex na perfuração retrógrada.",
        keywords: ["guia", "perfuracao", "degraus", "profundidade", "cortex"],
      },
      {
        id: "broca-aplicacao",
        question: "Qual é a aplicação da Broca Retrógrada?",
        answer:
          "O catálogo indica a broca para procedimentos artroscópicos de reconstrução ligamentar LCA/LCP, com realização de túneis na tíbia e no fêmur.",
        keywords: ["aplicacao", "indicacao", "lca", "lcp", "artroscopia", "joelho"],
      },
    ],
  }),

  "canula-silicone-tracport": knowledge({
    slug: "canula-silicone-tracport",
    sourceNote: "Resumo baseado no catálogo das Cânulas TracPort.",
    summary: [
      {
        title: "O que é",
        items: [
          "Cânula de silicone TracPort para artroscopia.",
          "Adequada para artroscopia do joelho e do ombro.",
        ],
      },
      {
        title: "Modelos",
        items: [
          "Cânula de Silicone TracPort 8x30 mm (810710400).",
          "Cânula de Silicone TracPort 8x40 mm (810710500).",
        ],
      },
      {
        title: "Características",
        items: [
          "Design bilateral de baixo perfil para maximizar o espaço de trabalho.",
          "Material flexível para evitar traumas nos tecidos.",
          "Estrutura fechada e textura especialmente projetadas para reduzir o vazamento de fluidos.",
        ],
      },
    ],
    entries: [
      {
        id: "canula-silicone-resumo",
        question: "O que é a Cânula de Silicone TracPort?",
        answer:
          "É uma cânula de silicone para artroscopia, com design bilateral de baixo perfil, material flexível e estrutura fechada para reduzir o vazamento de fluidos.",
        keywords: ["o que e", "canula", "silicone", "tracport", "artroscopia", "resumo"],
        suggested: true,
      },
      {
        id: "canula-silicone-tamanhos",
        question: "Quais tamanhos estão disponíveis?",
        answer:
          "O catálogo lista as medidas 8x30 mm (810710400) e 8x40 mm (810710500).",
        keywords: ["tamanhos", "medidas", "8x30", "8x40", "30 mm", "40 mm"],
        suggested: true,
      },
      {
        id: "canula-silicone-aplicacao",
        question: "Para quais articulações a cânula é indicada?",
        answer:
          "O catálogo indica a cânula de silicone para artroscopia do joelho e do ombro.",
        keywords: ["aplicacao", "indicacao", "joelho", "ombro", "articulacao"],
      },
      {
        id: "canula-silicone-beneficios",
        question: "Quais são as características da cânula de silicone?",
        answer:
          "O design bilateral de baixo perfil maximiza o espaço de trabalho, o material flexível ajuda a evitar traumas nos tecidos e a estrutura fechada com textura reduz o vazamento de fluidos.",
        keywords: ["caracteristicas", "beneficios", "baixo perfil", "flexivel", "vazamento"],
      },
    ],
  }),

  "canula-rosqueada-tracport": knowledge({
    slug: "canula-rosqueada-tracport",
    sourceNote: "Resumo baseado no catálogo das Cânulas TracPort.",
    summary: [
      {
        title: "O que é",
        items: [
          "Cânula rosqueada TracPort para acesso artroscópico.",
          "Possui corpo transparente e rosca de retenção.",
        ],
      },
      {
        title: "Modelos",
        items: [
          "Cânula Rosqueada TracPort 7x70 mm (810700500).",
          "Cânula Rosqueada TracPort 8x70 mm (810700900).",
          "Cânula Rosqueada TracPort 8x90 mm (810701000).",
        ],
      },
      {
        title: "Características",
        items: [
          "Estrutura fechada que reduz significativamente o vazamento de fluidos.",
          "Material flexível que diminui lesões nos tecidos moles.",
          "Corpo transparente para fácil visualização de instrumentos e suturas.",
          "Rosca com excelente retenção na articulação.",
          "Design ergonômico para facilitar o manuseio.",
        ],
      },
    ],
    entries: [
      {
        id: "canula-rosqueada-resumo",
        question: "O que é a Cânula Rosqueada TracPort?",
        answer:
          "É uma cânula para acesso artroscópico com corpo transparente, rosca de retenção e estrutura fechada para reduzir o vazamento de fluidos.",
        keywords: ["o que e", "canula", "rosqueada", "tracport", "artroscopia", "resumo"],
        suggested: true,
      },
      {
        id: "canula-rosqueada-tamanhos",
        question: "Quais tamanhos estão disponíveis?",
        answer:
          "O catálogo lista 7x70 mm (810700500), 8x70 mm (810700900) e 8x90 mm (810701000).",
        keywords: ["tamanhos", "medidas", "7x70", "8x70", "8x90", "70 mm", "90 mm"],
        suggested: true,
      },
      {
        id: "canula-rosqueada-rosca",
        question: "Qual a função da rosca?",
        answer:
          "A rosca oferece retenção na articulação e o design ergonômico facilita o manuseio. A estrutura fechada e o material flexível ajudam a reduzir vazamentos e lesões nos tecidos moles.",
        keywords: ["rosca", "retencao", "fixacao", "ergonomia", "vazamento"],
        suggested: true,
      },
      {
        id: "canula-rosqueada-visualizacao",
        question: "O corpo da cânula é transparente?",
        answer: "Sim. O catálogo descreve corpo transparente para fácil visualização de instrumentos e suturas.",
        keywords: ["transparente", "visualizacao", "instrumentos", "suturas"],
      },
    ],
  }),

  "easypass-dupla-sutura": knowledge({
    slug: "easypass-dupla-sutura",
    sourceNote: "Resumo baseado no catálogo EasyPass.",
    summary: [
      {
        title: "O que é",
        items: [
          "Passador de dupla-sutura EasyPass para procedimentos artroscópicos.",
          "Permite passar duas suturas em uma única etapa.",
        ],
      },
      {
        title: "Características",
        items: [
          "Design conciso e ergonômico para operação com uma só mão.",
          "Agulha de nitinol projetada para manter a forma enquanto flexionada.",
          "Mandíbula que agarra tecidos com até 12 mm de espessura.",
          "Design de baixo perfil compatível com cânulas de 5 mm.",
        ],
      },
      {
        title: "Códigos",
        items: [
          "EasyPass Suture Passers Needle 239 mm (810501700).",
          "Pinça Passadora de Sutura EasyPass (801302400).",
        ],
      },
    ],
    entries: [
      {
        id: "easypass-dupla-resumo",
        question: "O que é o Passador de Dupla-Sutura EasyPass?",
        answer:
          "É um passador de sutura para artroscopia que permite passar duas suturas em uma única etapa, com design ergonômico para operação com uma mão.",
        keywords: ["o que e", "dupla sutura", "easypass", "passador", "artroscopia", "resumo"],
        suggested: true,
      },
      {
        id: "easypass-dupla-tecido",
        question: "Qual a espessura de tecido que a mandíbula agarra?",
        answer: "O catálogo informa que a mandíbula agarra tecidos com até 12 mm de espessura.",
        keywords: ["espessura", "tecido", "12 mm", "mandibula", "agarrar"],
        suggested: true,
      },
      {
        id: "easypass-dupla-canula",
        question: "É compatível com qual tamanho de cânula?",
        answer: "O design de baixo perfil é compatível com cânulas de 5 mm.",
        keywords: ["canula", "5 mm", "compatibilidade", "baixo perfil"],
        suggested: true,
      },
      {
        id: "easypass-dupla-agulha",
        question: "Qual o material da agulha?",
        answer:
          "A agulha é de nitinol, projetada para manter a forma enquanto flexionada e proporcionar controle preciso.",
        keywords: ["agulha", "nitinol", "material", "flexao", "controle"],
      },
      {
        id: "easypass-dupla-codigos",
        question: "Quais são os códigos do produto?",
        answer:
          "O catálogo lista a agulha EasyPass Suture Passers Needle 239 mm (810501700) e a Pinça Passadora de Sutura EasyPass (801302400).",
        keywords: ["codigo", "codigos", "239 mm", "810501700", "801302400"],
      },
    ],
  }),

  "easypass-joelho": knowledge({
    slug: "easypass-joelho",
    sourceNote: "Resumo baseado no catálogo EasyPass para Joelho.",
    summary: [
      {
        title: "O que é",
        items: [
          "Passador de sutura para joelho EasyPass.",
          "Permite passar e capturar sutura em espaços reduzidos, em um único passo, através de um único portal.",
        ],
      },
      {
        title: "Características",
        items: [
          "Compatível com fios de sutura 0# e 2-0#.",
          "Indicado para sutura do corno posterior e raiz do menisco, conforme o catálogo.",
        ],
      },
      {
        title: "Códigos",
        items: [
          "EasyPass Suture Passers Needle 190 mm (810501600).",
          "Pinça Passadora de Sutura de Menisco (801302900).",
        ],
      },
    ],
    entries: [
      {
        id: "easypass-joelho-resumo",
        question: "O que é o Passador de Sutura para Joelho EasyPass?",
        answer:
          "É um passador de sutura para procedimentos artroscópicos do joelho que permite passar e capturar sutura em espaços reduzidos, em um único passo e por um único portal.",
        keywords: ["o que e", "joelho", "easypass", "passador", "resumo"],
        suggested: true,
      },
      {
        id: "easypass-joelho-fios",
        question: "Quais fios de sutura são compatíveis?",
        answer: "O catálogo informa compatibilidade com fios 0# e 2-0#.",
        keywords: ["fios", "sutura", "0#", "2-0", "compatibilidade"],
        suggested: true,
      },
      {
        id: "easypass-joelho-indicacao",
        question: "Para que o passador é indicado?",
        answer:
          "O catálogo indica para sutura do corno posterior e raiz do menisco. Para avaliar outro procedimento, consulte o atendimento técnico.",
        keywords: ["indicacao", "para que serve", "menisco", "corno posterior", "raiz"],
        suggested: true,
      },
      {
        id: "easypass-joelho-codigos",
        question: "Quais são os códigos do produto?",
        answer:
          "O catálogo lista a agulha EasyPass Suture Passers Needle 190 mm (810501600) e a Pinça Passadora de Sutura de Menisco (801302900).",
        keywords: ["codigo", "codigos", "190 mm", "810501600", "801302900"],
      },
    ],
  }),

  "easypass-menisco": knowledge({
    slug: "easypass-menisco",
    sourceNote: "Resumo baseado no catálogo EasyPass Menisco.",
    summary: [
      {
        title: "O que é",
        items: [
          "Passador de sutura para menisco EasyPass.",
          "Permite passar e capturar sutura em espaços reduzidos, em um único passo, por um único portal.",
        ],
      },
      {
        title: "Características",
        items: [
          "Compatível com fios de sutura 0# e 2-0#.",
          "Indicado para sutura do corno posterior e raiz do menisco.",
        ],
      },
      {
        title: "Códigos",
        items: [
          "EasyPass Suture Passers Needle 190 mm (810501600).",
          "Pinça Passadora de Sutura de Menisco (801302900).",
        ],
      },
    ],
    entries: [
      {
        id: "easypass-menisco-resumo",
        question: "O que é o Passador de Sutura para Menisco EasyPass?",
        answer:
          "É um passador de sutura para artroscopia que permite passar e capturar sutura em espaços reduzidos, em um único passo e por um único portal, para sutura do corno posterior e raiz do menisco.",
        keywords: ["o que e", "menisco", "easypass", "passador", "resumo"],
        suggested: true,
      },
      {
        id: "easypass-menisco-fios",
        question: "Quais fios de sutura são compatíveis?",
        answer: "O catálogo informa compatibilidade com fios 0# e 2-0#.",
        keywords: ["fios", "sutura", "0#", "2-0", "compatibilidade"],
        suggested: true,
      },
      {
        id: "easypass-menisco-indicacao",
        question: "Qual a indicação do passador de menisco?",
        answer:
          "O catálogo indica para sutura do corno posterior e raiz do menisco. Para avaliar outro procedimento, consulte o atendimento técnico.",
        keywords: ["indicacao", "corno posterior", "raiz", "menisco"],
        suggested: true,
      },
      {
        id: "easypass-menisco-codigos",
        question: "Quais são os códigos do produto?",
        answer:
          "O catálogo lista a agulha EasyPass Suture Passers Needle 190 mm (810501600) e a Pinça Passadora de Sutura de Menisco (801302900).",
        keywords: ["codigo", "codigos", "190 mm", "810501600", "801302900"],
      },
    ],
  }),

  "easypass-frog": knowledge({
    slug: "easypass-frog",
    sourceNote: "Resumo baseado no catálogo EasyPass Frog.",
    summary: [
      {
        title: "O que é",
        items: [
          "Passador de sutura EasyPass Frog para cirurgia artroscópica.",
          "Possui variedade de ângulos de ponta e espessura de 1,5 mm.",
        ],
      },
      {
        title: "Características",
        items: [
          "A variedade de ângulos e a espessura de 1,5 mm atendem às necessidades clínicas da cirurgia artroscópica.",
          "A precisão é descrita como especialmente importante em cirurgias de quadril, onde o acesso pode ser restrito e delicado.",
        ],
      },
      {
        title: "Modelos",
        items: [
          "EasyPass Suture Passers 45° Direita 205 mm (810500100).",
          "EasyPass Suture Passers 45° Esquerda 205 mm (810500200).",
          "EasyPass Suture Passers Crescent 205 mm (810500700).",
        ],
      },
    ],
    entries: [
      {
        id: "easypass-frog-resumo",
        question: "O que é o EasyPass Frog?",
        answer:
          "É um passador de sutura para artroscopia com variedade de ângulos de ponta e espessura de 1,5 mm, descrito como útil em acessos restritos, como cirurgias de quadril.",
        keywords: ["o que e", "frog", "easypass", "passador", "artroscopia", "resumo"],
        suggested: true,
      },
      {
        id: "easypass-frog-modelos",
        question: "Quais modelos estão disponíveis?",
        answer:
          "O catálogo lista 45° Direita 205 mm (810500100), 45° Esquerda 205 mm (810500200) e Crescent 205 mm (810500700).",
        keywords: ["modelos", "45", "direita", "esquerda", "crescent", "205 mm"],
        suggested: true,
      },
      {
        id: "easypass-frog-espessura",
        question: "Qual a espessura da ponta?",
        answer: "O catálogo informa espessura de 1,5 mm.",
        keywords: ["espessura", "1,5 mm", "ponta"],
        suggested: true,
      },
      {
        id: "easypass-frog-quadril",
        question: "Por que o produto é indicado para quadril?",
        answer:
          "O catálogo destaca que a precisão da ponta é especialmente importante em cirurgias de quadril, onde o acesso à área de operação pode ser restrito e delicado.",
        keywords: ["quadril", "acesso", "precisao", "cirurgia"],
      },
    ],
  }),

  "easypass-multifire": knowledge({
    slug: "easypass-multifire",
    sourceNote: "Resumo baseado nas informações disponíveis do catálogo EasyPass. A ficha detalhada deve ser confirmada com o atendimento técnico.",
    limited: true,
    summary: [
      {
        title: "O que é",
        items: [
          "Passador de sutura multi-fire da linha EasyPass.",
          "O catálogo identifica o produto como passador de sutura multi-fire.",
        ],
      },
      {
        title: "Informações disponíveis",
        items: [
          "A linha EasyPass é destinada a procedimentos artroscópicos.",
          "Os detalhes específicos do sistema multi-fire, como número de disparos, medidas e compatibilidades, não estão descritos no material disponível.",
        ],
      },
      {
        title: "Observação",
        items: [
          "Para especificações completas e indicação de uso, fale com o atendimento técnico.",
        ],
      },
    ],
    entries: [
      {
        id: "easypass-multifire-resumo",
        question: "O que é o EasyPass Multi-fire?",
        answer:
          "É um passador de sutura multi-fire da linha EasyPass, identificado no catálogo para procedimentos artroscópicos. Os detalhes específicos do sistema multi-fire não estão descritos no material disponível.",
        keywords: ["o que e", "multi-fire", "multifire", "easypass", "passador", "resumo"],
        suggested: true,
      },
      {
        id: "easypass-multifire-especificacoes",
        question: "Quais são as especificações do multi-fire?",
        answer:
          "A ficha detalhada do multi-fire não está disponível nesta base. Número de disparos, medidas e compatibilidades devem ser confirmados com o atendimento técnico.",
        keywords: ["especificacoes", "disparos", "medidas", "compatibilidade"],
        suggested: true,
      },
      {
        id: "easypass-multifire-aplicacao",
        question: "Para que serve o EasyPass Multi-fire?",
        answer:
          "O material identifica o produto como passador de sutura multi-fire da linha EasyPass, destinado a procedimentos artroscópicos. Para confirmar a aplicação em um procedimento específico, consulte o atendimento técnico.",
        keywords: ["aplicacao", "indicacao", "artroscopia", "para que serve"],
      },
    ],
  }),

  "cimentos-ortopedicos-subiton": knowledge({
    slug: "cimentos-ortopedicos-subiton",
    sourceNote: "Resumo baseado no catálogo de Cimentos e Espaçadores Subiton.",
    summary: [
      {
        title: "O que é",
        items: [
          "Cimentos acrílicos estéreis para cimentação e fixação óssea.",
          "Indicados para ortopedia e outras especialidades cirúrgicas que necessitem fixar elementos protéticos com material acrílico estéril.",
        ],
      },
      {
        title: "Subiton RO",
        items: [
          "Cimento ósseo Subiton RO 40 g + 20 ml (código 880000).",
          "Alta viscosidade e aplicação manual.",
          "Passa rapidamente ao estado plástico, proporcionando tempo de manuseio ideal.",
        ],
      },
      {
        title: "Subiton G",
        items: [
          "Cimento ósseo com antibiótico Subiton G 40 g + 20 ml (código 880200).",
          "Contém antibiótico gentamicina 1,25%.",
          "Indicado para prevenção de infecções, reintervenções ou pacientes de alto risco, conforme o material.",
        ],
      },
      {
        title: "Subiton GUN",
        items: [
          "Cimento ósseo Subiton GUN 40 g + 20 ml (código 880320).",
          "Baixa viscosidade e aplicação com kit de cimentação.",
          "Proporciona maior tempo de manuseio e melhor introdução do cimento no osso.",
          "O material recomenda o uso com misturador.",
        ],
      },
      {
        title: "Subiton GUN G",
        items: [
          "Cimento ósseo com antibiótico Subiton GUN G 40 g + 20 ml (código 880420).",
          "Contém antibiótico gentamicina 1,25%.",
        ],
      },
      {
        title: "Características gerais",
        items: [
          "Excelente resistência ao desgaste, conforme o catálogo.",
          "Performance descrita como superior para fixação dos implantes.",
        ],
      },
    ],
    entries: [
      {
        id: "cimentos-resumo",
        question: "O que são os Cimentos Ortopédicos Subiton?",
        answer:
          "São cimentos acrílicos estéreis para cimentação e fixação óssea em ortopedia e outras especialidades que necessitem fixar elementos protéticos.",
        keywords: ["o que e", "cimento", "subiton", "ortopedia", "fixacao", "resumo"],
        suggested: true,
      },
      {
        id: "cimentos-ro",
        question: "Qual a diferença do Subiton RO?",
        answer:
          "O Subiton RO é um cimento de alta viscosidade e aplicação manual, que passa rapidamente ao estado plástico e proporciona tempo de manuseio ideal. Está disponível em 40 g + 20 ml (código 880000).",
        keywords: ["ro", "alta viscosidade", "manual", "880000"],
        suggested: true,
      },
      {
        id: "cimentos-gun",
        question: "Qual a diferença do Subiton GUN?",
        answer:
          "O Subiton GUN é um cimento de baixa viscosidade para aplicação com kit de cimentação, com maior tempo de manuseio e melhor introdução do cimento no osso. O material recomenda uso com misturador. Disponível em 40 g + 20 ml (código 880320).",
        keywords: ["gun", "baixa viscosidade", "kit", "misturador", "880320"],
        suggested: true,
      },
      {
        id: "cimentos-antibiotico",
        question: "Quais versões têm antibiótico?",
        answer:
          "As versões Subiton G (880200) e Subiton GUN G (880420) contêm antibiótico gentamicina 1,25%. O material as indica para prevenção de infecções, reintervenções ou pacientes de alto risco.",
        keywords: ["antibiotico", "gentamicina", "g", "gun g", "880200", "880420"],
        suggested: true,
      },
      {
        id: "cimentos-indicacao",
        question: "Para que os cimentos são indicados?",
        answer:
          "O catálogo indica para cimentações e fixações ósseas em ortopedia e outras especializações cirúrgicas que necessitem fixar elementos protéticos com material acrílico estéril.",
        keywords: ["indicacao", "aplicacao", "ortopedia", "protese", "fixacao"],
      },
    ],
  }),

  "espacadores-subiton": knowledge({
    slug: "espacadores-subiton",
    sourceNote: "Resumo baseado no catálogo de Cimentos e Espaçadores Subiton.",
    summary: [
      {
        title: "O que é",
        items: [
          "Espaçadores Subiton para substituir provisoriamente componentes protéticos infectados e auxiliar no tratamento.",
        ],
      },
      {
        title: "Vantagens descritas",
        items: [
          "Contribuem para a qualidade de vida do paciente durante o tempo de cura da infecção.",
          "Simplificam a cirurgia de revisão, tanto para a colocação da prótese definitiva quanto para a reabilitação.",
          "Promovem liberação eficaz do antibiótico no local.",
        ],
      },
      {
        title: "Modelos para joelho",
        items: [
          "Espaçador de Joelho Subiton RF58 (880910).",
          "Espaçador de Joelho Subiton RF65 (880915).",
          "Espaçador de Joelho Subiton RF72 (880909).",
          "Espaçador de Joelho Subiton RF79 (880916).",
        ],
      },
      {
        title: "Modelos para quadril",
        items: [
          "Espaçador de Quadril Charnley 40C (880950).",
          "Espaçador de Quadril Charnley 48C (880935).",
          "Espaçador de Quadril Charnley 56C (880945).",
          "Espaçador de Quadril Muller 48M (880930).",
          "Espaçador de Quadril Muller 56M (880940).",
        ],
      },
    ],
    entries: [
      {
        id: "espacadores-resumo",
        question: "O que são os Espaçadores Subiton?",
        answer:
          "São espaçadores para substituir provisoriamente componentes protéticos infectados e auxiliar no tratamento, com liberação local de antibiótico.",
        keywords: ["o que e", "espacador", "subiton", "infectado", "revisao", "resumo"],
        suggested: true,
      },
      {
        id: "espacadores-joelho",
        question: "Quais modelos de joelho estão disponíveis?",
        answer:
          "O catálogo lista RF58 (880910), RF65 (880915), RF72 (880909) e RF79 (880916).",
        keywords: ["joelho", "rf58", "rf65", "rf72", "rf79", "modelos"],
        suggested: true,
      },
      {
        id: "espacadores-quadril",
        question: "Quais modelos de quadril estão disponíveis?",
        answer:
          "O catálogo lista Charnley 40C (880950), 48C (880935) e 56C (880945), além de Muller 48M (880930) e 56M (880940).",
        keywords: ["quadril", "charnley", "muller", "40c", "48c", "56c", "48m", "56m"],
        suggested: true,
      },
      {
        id: "espacadores-funcao",
        question: "Qual a função dos espaçadores?",
        answer:
          "Os espaçadores substituem provisoriamente componentes protéticos infectados, auxiliam na qualidade de vida durante o tratamento da infecção e simplificam a cirurgia de revisão, com liberação eficaz do antibiótico no local.",
        keywords: ["funcao", "para que serve", "antibiotico", "revisao", "tratamento"],
      },
    ],
  }),

  "aktibone-substituto-osseo": knowledge({
    slug: "aktibone-substituto-osseo",
    sourceNote: "Resumo baseado nas informações disponíveis do produto. A ficha detalhada deve ser confirmada com o atendimento técnico.",
    limited: true,
    summary: [
      {
        title: "O que é",
        items: [
          "Substituto ósseo sintético, bioativo e reabsorvível à base de vidro bioativo 45S5.",
          "Destinado ao preenchimento de defeitos ósseos em adultos e crianças.",
        ],
      },
      {
        title: "Apresentações e características",
        items: [
          "Disponível em grânulos e putty injetável.",
          "Estimula a regeneração óssea.",
          "A descrição do produto cita efeito bactericida comprovado.",
        ],
      },
      {
        title: "Indicações citadas",
        items: [
          "Cirurgia ortopédica.",
          "Cirurgia de coluna.",
          "Buco-maxilo-facial.",
          "Preenchimento de defeitos ósseos e cavidades tumorais.",
        ],
      },
      {
        title: "Observação",
        items: [
          "Apresentações, volumes e modo de uso devem ser confirmados com o atendimento técnico.",
        ],
      },
    ],
    entries: [
      {
        id: "aktibone-resumo",
        question: "O que é o AktiBone?",
        answer:
          "O AktiBone é um substituto ósseo sintético, bioativo e reabsorvível à base de vidro bioativo 45S5, para preenchimento de defeitos ósseos em adultos e crianças.",
        keywords: ["o que e", "aktibone", "substituto osseo", "vidro bioativo", "45s5", "resumo"],
        suggested: true,
      },
      {
        id: "aktibone-apresentacoes",
        question: "Quais apresentações estão disponíveis?",
        answer:
          "A descrição do produto cita grânulos e putty injetável. Para volumes e apresentações específicas, consulte o atendimento técnico.",
        keywords: ["apresentacoes", "granulos", "putty", "injetavel"],
        suggested: true,
      },
      {
        id: "aktibone-indicacoes",
        question: "Quais são as indicações do AktiBone?",
        answer:
          "As informações disponíveis citam cirurgia ortopédica, cirurgia de coluna, buco-maxilo-facial e preenchimento de defeitos ósseos e cavidades tumorais.",
        keywords: ["indicacoes", "aplicacoes", "ortopedia", "coluna", "buco", "tumoral"],
        suggested: true,
      },
    ],
  }),

  "nanogel-substituto-osseo-injetavel": knowledge({
    slug: "nanogel-substituto-osseo-injetavel",
    sourceNote: "Resumo baseado nas informações disponíveis do produto. A ficha detalhada deve ser confirmada com o atendimento técnico.",
    limited: true,
    summary: [
      {
        title: "O que é",
        items: [
          "Substituto ósseo injetável em gel de nanohidroxiapatita.",
          "Osteocondutor, projetado para preencher defeitos ósseos não intrínsecos à estabilidade óssea.",
        ],
      },
      {
        title: "Características",
        items: [
          "Biocompatível.",
          "Regeneração rápida, conforme a descrição do produto.",
          "Eliminação completa em menos de 1 ano.",
        ],
      },
      {
        title: "Indicações citadas",
        items: [
          "Preenchimento de defeitos ósseos.",
          "Fusão de coluna vertebral.",
          "Gaiola intercorporal.",
          "Cistos ósseos.",
        ],
      },
      {
        title: "Observação",
        items: [
          "Apresentações, volumes e modo de uso devem ser confirmados com o atendimento técnico.",
        ],
      },
    ],
    entries: [
      {
        id: "nanogel-resumo",
        question: "O que é o NANOGEL?",
        answer:
          "O NANOGEL é um substituto ósseo injetável em gel de nanohidroxiapatita, osteocondutor, para preenchimento de defeitos ósseos não intrínsecos à estabilidade óssea.",
        keywords: ["o que e", "nanogel", "substituto osseo", "nanohidroxiapatita", "gel", "resumo"],
        suggested: true,
      },
      {
        id: "nanogel-reabsorcao",
        question: "Qual é o tempo de reabsorção?",
        answer:
          "A descrição do produto informa eliminação completa em menos de 1 ano. Para detalhes de comportamento em cada aplicação, consulte o atendimento técnico.",
        keywords: ["reabsorcao", "eliminacao", "1 ano", "tempo"],
        suggested: true,
      },
      {
        id: "nanogel-indicacoes",
        question: "Quais são as indicações do NANOGEL?",
        answer:
          "As informações disponíveis citam preenchimento de defeitos ósseos, fusão de coluna vertebral, gaiola intercorporal e cistos ósseos.",
        keywords: ["indicacoes", "aplicacoes", "coluna", "gaiola", "cisto"],
        suggested: true,
      },
    ],
  }),

  "betamix-gel-barreira-adesao": knowledge({
    slug: "betamix-gel-barreira-adesao",
    sourceNote: "Resumo baseado nas informações disponíveis do produto. A ficha detalhada deve ser confirmada com o atendimento técnico.",
    limited: true,
    summary: [
      {
        title: "O que é",
        items: [
          "Gel transparente viscoso, estéril, biocompatível e reabsorvível com ácido hialurônico altamente reticulado.",
          "Indicado para prevenir ou reduzir a formação de aderências pós-cirúrgicas.",
        ],
      },
      {
        title: "Características",
        items: [
          "Aplicador de precisão.",
          "100% absorvível em 2 semanas.",
          "Não pirogênico.",
          "Compatível com ressonância magnética.",
        ],
      },
      {
        title: "Indicações citadas",
        items: [
          "Cirurgias de nervos periféricos.",
          "Cirurgias de tendões.",
          "Cirurgias abdomino-pélvicas.",
        ],
      },
      {
        title: "Observação",
        items: [
          "Apresentações, volumes e modo de uso devem ser confirmados com o atendimento técnico.",
        ],
      },
    ],
    entries: [
      {
        id: "betamix-resumo",
        question: "O que é o Betamix?",
        answer:
          "O Betamix é um gel transparente, estéril, biocompatível e reabsorvível com ácido hialurônico altamente reticulado, indicado para prevenir ou reduzir aderências pós-cirúrgicas.",
        keywords: ["o que e", "betamix", "gel", "barreira", "adesao", "acido hialuronico", "resumo"],
        suggested: true,
      },
      {
        id: "betamix-reabsorcao",
        question: "Em quanto tempo o gel é absorvido?",
        answer:
          "A descrição do produto informa 100% absorvível em 2 semanas. Para detalhes de uso, consulte o atendimento técnico.",
        keywords: ["absorcao", "reabsorcao", "2 semanas", "tempo"],
        suggested: true,
      },
      {
        id: "betamix-indicacoes",
        question: "Quais são as indicações do Betamix?",
        answer:
          "As informações disponíveis citam cirurgias de nervos periféricos, tendões e procedimentos abdomino-pélvicos.",
        keywords: ["indicacoes", "aplicacoes", "nervos", "tendoes", "abdomino-pelvicas"],
        suggested: true,
      },
      {
        id: "betamix-rm",
        question: "O produto é compatível com ressonância magnética?",
        answer: "Sim. A descrição do produto informa compatibilidade com ressonância magnética.",
        keywords: ["ressonancia", "rm", "compativel", "magnetica"],
      },
    ],
  }),
};

export function getProductKnowledge(slug: string): ProductKnowledge | undefined {
  return productKnowledge[slug];
}
