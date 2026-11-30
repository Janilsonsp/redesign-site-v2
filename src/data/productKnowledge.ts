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
    sourceNote: "Resumo baseado no material técnico do AktiBone e no catálogo C3.",
    summary: [
      {
        title: "O que é",
        items: [
          "Substituto ósseo sintético, bioativo e reabsorvível à base de vidro bioativo 45S5.",
          "Destinado ao preenchimento de defeitos ósseos em adultos e crianças.",
        ],
      },
      {
        title: "Composição e apresentações",
        items: [
          "O vidro bioativo é composto de silício, cálcio, sódio e fósforo.",
          "Disponível em grânulos e putty injetável.",
          "Os grânulos podem ser misturados com soro ou sangue para formar uma massa consistente.",
          "O putty injetável é apresentado pronto para uso.",
        ],
      },
      {
        title: "Mecanismo descrito",
        items: [
          "O material descreve troca iônica, formação de camada mineral, ativação de osteoblastos e regeneração óssea ao longo das semanas.",
          "O vidro bioativo é descrito como mais reativo que materiais inertes, como hidroxiapatita ou fosfato de cálcio.",
          "O material relata efeito bactericida in vitro do biovidro 45S5.",
        ],
      },
      {
        title: "Indicações citadas",
        items: [
          "Cirurgia ortopédica.",
          "Cirurgia de coluna.",
          "Cirurgia de cabeça e pescoço e bucomaxilofacial.",
          "Preenchimento de defeitos ósseos e cavidades tumorais.",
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
          "O AktiBone está disponível em grânulos e putty injetável. Os grânulos podem ser misturados com soro ou sangue; o putty é pronto para uso.",
        keywords: ["apresentacoes", "granulos", "putty", "injetavel", "soro", "sangue"],
        suggested: true,
      },
      {
        id: "aktibone-composicao",
        question: "Qual é a composição do AktiBone?",
        answer:
          "O material informa que o AktiBone é feito de vidro bioativo, composto de silício, cálcio, sódio e fósforo, minerais naturalmente presentes no corpo humano.",
        keywords: ["composicao", "vidro bioativo", "silicio", "calcio", "sodio", "fosforo"],
        suggested: true,
      },
      {
        id: "aktibone-indicacoes",
        question: "Quais são as indicações do AktiBone?",
        answer:
          "As informações disponíveis citam cirurgia ortopédica, cirurgia de coluna, cirurgia de cabeça e pescoço, bucomaxilofacial, preenchimento de defeitos ósseos e cavidades tumorais.",
        keywords: ["indicacoes", "aplicacoes", "ortopedia", "coluna", "buco", "tumoral"],
        suggested: true,
      },
      {
        id: "aktibone-bactericida",
        question: "O material cita efeito bactericida?",
        answer:
          "Sim. O material relata testes in vitro com efeito bactericida do biovidro 45S5. Para indicações e uso clínico, consulte o atendimento técnico e as instruções do fabricante.",
        keywords: ["bactericida", "in vitro", "45s5", "bacteria", "antibacteriano"],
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

  "adinizer-smart-kit": knowledge({
    slug: "adinizer-smart-kit",
    sourceNote: "Resumo baseado na apresentação Adinizer Smart Kit 2025.",
    summary: [
      {
        title: "O que é",
        items: [
          "Sistema para micronização mecânica de tecido adiposo em circuito fechado.",
          "Os discos são de uso único e possuem bordas afiadas nos orifícios.",
        ],
      },
      {
        title: "Como funciona",
        items: [
          "A gordura passa pelos discos e é homogeneizada em nanogordura, microgordura ou gel fino, sem emulsificação.",
          "O processo é mecânico e não enzimático, com duração de 5 a 15 minutos.",
          "Preserva adipócitos jovens e células estromais, conforme o material.",
        ],
      },
      {
        title: "Apresentações e aplicações",
        items: [
          "Discos de 4000, 2400, 1200, 600 e 400 µm.",
          "Aplicações citadas em joelho, quadril, ombro, tornozelo e pé, coluna e feridas.",
          "Também é descrito o uso em enxertos de tecido adiposo e técnicas ARAT e MEST.",
        ],
      },
    ],
    entries: [
      {
        id: "adinizer-resumo",
        question: "O que é o Adinizer Smart Kit?",
        answer:
          "O Adinizer Smart Kit é um sistema fechado para micronização mecânica de tecido adiposo. Ele processa a gordura em diferentes tamanhos, sem enzimas, para aplicações regenerativas.",
        keywords: ["o que e", "adinizer", "smart kit", "gordura", "tecido adiposo", "resumo"],
        suggested: true,
      },
      {
        id: "adinizer-discos",
        question: "Quais tamanhos de disco estão disponíveis?",
        answer:
          "Os discos são de uso único e estão disponíveis em 4000, 2400, 1200, 600 e 400 µm.",
        keywords: ["discos", "tamanhos", "4000", "2400", "1200", "600", "400", "microns"],
        suggested: true,
      },
      {
        id: "adinizer-processo",
        question: "O processo usa enzimas?",
        answer:
          "Não. O material descreve um processo totalmente mecânico e não enzimático, em sistema fechado, com duração de 5 a 15 minutos.",
        keywords: ["enzima", "mecanico", "nao enzimatico", "sistema fechado", "tempo"],
        suggested: true,
      },
      {
        id: "adinizer-aplicacoes",
        question: "Quais são as aplicações citadas para o Adinizer?",
        answer:
          "O material cita aplicações em ortopedia regenerativa, joelho, quadril, ombro, tornozelo e pé, coluna e tratamento de feridas.",
        keywords: ["aplicacoes", "indicacoes", "joelho", "quadril", "ombro", "coluna", "feridas"],
      },
    ],
  }),

  "initial-a-kit-fibula-tornozelo": knowledge({
    slug: "initial-a-kit-fibula-tornozelo",
    sourceNote: "Resumo baseado no catálogo Initial A da X-tremities.",
    summary: [
      {
        title: "O que é",
        items: [
          "Kit estéril e de uso único com implantes e instrumentais para cirurgia do tornozelo e fíbula.",
          "Destinado à fixação de fraturas, osteotomias e pseudartroses em adultos.",
        ],
      },
      {
        title: "Indicações",
        items: [
          "Fíbula distal e diafisária.",
          "Tíbia distal.",
          "Reparação sindesmótica.",
        ],
      },
      {
        title: "Características",
        items: [
          "Placas padrão e simétricas em liga de titânio.",
          "Parafusos de Ø2,8 mm, Ø3,5 mm e Ø4,0 mm.",
          "Bloqueio monoaxial e poliaxial de ±10°.",
          "Instrumentais estéreis incluídos no kit.",
        ],
      },
    ],
    entries: [
      {
        id: "initial-a-resumo",
        question: "O que é o Initial A?",
        answer:
          "O Initial A é um kit estéril de uso único para fixação de fraturas, osteotomias e pseudartroses da fíbula distal e diafisária, tíbia distal e reparação sindesmótica em adultos.",
        keywords: ["o que e", "initial a", "kit", "fibula", "tornozelo", "resumo"],
        suggested: true,
      },
      {
        id: "initial-a-indicacoes",
        question: "Quais fraturas o Initial A trata?",
        answer:
          "O catálogo indica fraturas da fíbula distal e diafisária, fraturas da tíbia distal, osteotomias, pseudartroses e reparação sindesmótica.",
        keywords: ["indicacoes", "fratura", "fibula", "tibia", "sindesmose", "pseudartrose"],
        suggested: true,
      },
      {
        id: "initial-a-kits",
        question: "Quais kits compõem a linha?",
        answer:
          "A linha possui o Kit Fíbula e o Kit Syndesmosis, com placas padrão ou simétricas e instrumentais específicos para cada configuração.",
        keywords: ["kits", "kit fibula", "kit syndesmosis", "sindesmose", "placas"],
        suggested: true,
      },
      {
        id: "initial-a-fixacao",
        question: "Qual é o sistema de fixação?",
        answer:
          "O sistema combina bloqueio monoaxial e poliaxial de ±10°, com parafusos de Ø2,8 mm, Ø3,5 mm e Ø4,0 mm em liga de titânio.",
        keywords: ["fixacao", "bloqueio", "monoaxial", "poliaxial", "parafusos", "titânio"],
      },
    ],
  }),

  "initial-r-xpert-2-4-kit-mao-punho": knowledge({
    slug: "initial-r-xpert-2-4-kit-mao-punho",
    sourceNote: "Resumo baseado no catálogo Initial R Xpert 2.4 da X-tremities.",
    summary: [
      {
        title: "O que é",
        items: [
          "Kit estéril de uso único para cirurgias da mão e do punho.",
          "Indicado para fixação de fraturas, osteotomias e artrodeses em adultos.",
        ],
      },
      {
        title: "Placas e parafusos",
        items: [
          "13 tipos de placas, incluindo placas de borda volar.",
          "5 comprimentos, 3 larguras e modelos para lado esquerdo e direito.",
          "Parafusos bloqueados e não bloqueados de Ø2,4 mm.",
        ],
      },
      {
        title: "Fixação",
        items: [
          "Bloqueio monoaxial e poliaxial de ±10°.",
          "Implantes em titânio e instrumentais estéreis no kit.",
        ],
      },
    ],
    entries: [
      {
        id: "initial-r-resumo",
        question: "O que é o Initial R Xpert 2.4?",
        answer:
          "O Initial R Xpert 2.4 é um kit estéril de uso único para fixação de fraturas da mão e do antebraço, osteotomias e artrodeses em adultos.",
        keywords: ["o que e", "initial r", "xpert", "mao", "punho", "radio distal", "resumo"],
        suggested: true,
      },
      {
        id: "initial-r-indicacoes",
        question: "Quais são as indicações do Initial R Xpert 2.4?",
        answer:
          "O catálogo indica fixação de fraturas da mão e do antebraço, incluindo rádio distal, osteotomias e artrodeses em adultos.",
        keywords: ["indicacoes", "fratura", "mao", "antebraco", "radio", "artrodese"],
        suggested: true,
      },
      {
        id: "initial-r-placas",
        question: "Quantos tipos de placas estão disponíveis?",
        answer:
          "A linha possui 13 tipos de placas, com 5 comprimentos, 3 larguras e placas de borda volar dedicadas para os lados esquerdo e direito.",
        keywords: ["placas", "13", "comprimentos", "larguras", "borda volar"],
        suggested: true,
      },
      {
        id: "initial-r-parafusos",
        question: "Qual o diâmetro dos parafusos?",
        answer:
          "Os parafusos são de Ø2,4 mm, nas versões bloqueada e não bloqueada, com bloqueio poliaxial de ±10°.",
        keywords: ["parafusos", "2,4", "bloqueado", "nao bloqueado", "poliaxial"],
      },
    ],
  }),

  "kemis-h1-h3-laminas-ultrassom": knowledge({
    slug: "kemis-h1-h3-laminas-ultrassom",
    sourceNote: "Resumo baseado no catálogo Kemis da Newclip Technics.",
    summary: [
      {
        title: "O que é",
        items: [
          "Lâminas sonovisíveis de uso único para cortar tecidos moles.",
          "Indicadas em compressões de nervos, tendões, músculos ou ligamentos.",
        ],
      },
      {
        title: "Modelos",
        items: [
          "Kemis H1: incisão de 3 a 5 mm.",
          "Kemis H3: incisão de 7 a 15 mm.",
        ],
      },
      {
        title: "Aplicações citadas",
        items: [
          "Síndrome do túnel do carpo e dedo em gatilho.",
          "Tenossinovite de De Quervain e epicondilite.",
          "Síndrome do pronador e síndrome compartimental.",
          "Procedimento pode ser guiado por ultrassom.",
        ],
      },
    ],
    entries: [
      {
        id: "kemis-resumo",
        question: "O que é o Kemis?",
        answer:
          "O Kemis é uma linha de lâminas sonovisíveis de uso único para secção de tecidos moles em compressões de nervos, tendões, músculos ou ligamentos.",
        keywords: ["o que e", "kemis", "lamina", "sonovisivel", "tecidos moles", "resumo"],
        suggested: true,
      },
      {
        id: "kemis-modelos",
        question: "Qual a diferença entre Kemis H1 e H3?",
        answer:
          "O Kemis H1 é indicado para incisões de 3 a 5 mm e o Kemis H3 para incisões de 7 a 15 mm, com lâminas de desenhos específicos.",
        keywords: ["h1", "h3", "modelos", "incisao", "3 a 5", "7 a 15"],
        suggested: true,
      },
      {
        id: "kemis-indicacoes",
        question: "Quais condições podem ser tratadas com o Kemis?",
        answer:
          "O material cita túnel do carpo, dedo em gatilho, De Quervain, epicondilite, síndrome do pronador e síndrome compartimental.",
        keywords: ["indicacoes", "tunel do carpo", "gatilho", "de quervain", "epicondilite", "pronador"],
        suggested: true,
      },
      {
        id: "kemis-ultrassom",
        question: "O procedimento pode ser guiado por ultrassom?",
        answer:
          "Sim. O material informa que o procedimento pode ser guiado por ultrassom e que as lâminas são sonovisíveis.",
        keywords: ["ultrassom", "usg", "guiado", "sonovisivel"],
      },
    ],
  }),

  "sistema-lavagem-pulsatil": knowledge({
    slug: "sistema-lavagem-pulsatil",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      {
        title: "O que é",
        items: [
          "Sistema portátil de lavagem pulsátil para limpeza e desbridamento de tecidos.",
          "Fornecido em estojo de PVC e embalagem cirúrgica.",
        ],
      },
      {
        title: "Características",
        items: [
          "Bateria interna e uso portátil.",
          "Duas velocidades de pulso: rápida e lenta.",
          "Clipe de parada de água.",
          "Pontas de pulverização em leque para áreas extensas.",
        ],
      },
      {
        title: "Indicações",
        items: [
          "Cirurgias ortopédicas.",
          "Feridas crônicas e lesões traumáticas.",
          "Queimaduras e infecções em áreas cirúrgicas.",
        ],
      },
    ],
    entries: [
      {
        id: "lavagem-pulsatil-resumo",
        question: "O que é o Sistema de Lavagem Pulsátil?",
        answer:
          "É um sistema portátil com bateria interna para limpeza e desbridamento de tecidos, com duas velocidades de pulso e pontas de pulverização em leque.",
        keywords: ["o que e", "lavagem pulsatil", "pulsatil", "desbridamento", "portatil", "resumo"],
        suggested: true,
      },
      {
        id: "lavagem-pulsatil-indicacoes",
        question: "Para que o sistema é indicado?",
        answer:
          "O catálogo indica limpeza e desbridamento em cirurgias ortopédicas, feridas crônicas, lesões traumáticas, queimaduras e infecções em áreas cirúrgicas.",
        keywords: ["indicacoes", "ortopedia", "feridas", "queimaduras", "trauma"],
        suggested: true,
      },
      {
        id: "lavagem-pulsatil-controle",
        question: "Como é o controle de fluxo?",
        answer:
          "O sistema possui duas velocidades de pulso, rápida e lenta, além de um clipe de parada de água para maior controle durante o procedimento.",
        keywords: ["controle", "fluxo", "velocidade", "pulso", "clipe"],
        suggested: true,
      },
    ],
  }),

  "cleanup-desbridador-irrigador-feridas": knowledge({
    slug: "cleanup-desbridador-irrigador-feridas",
    sourceNote: "Resumo baseado no material explicativo CleanUp da Luniv.",
    summary: [
      {
        title: "O que é",
        items: [
          "Desbridador e irrigador de feridas por micro pulverização.",
          "Converte soro fisiológico em microgotas com oxigênio hospitalar.",
        ],
      },
      {
        title: "Características",
        items: [
          "Microgotas de 5 a 100 µm e velocidade de até 200 m/s.",
          "Pressão ajustável de 4 a 15 psi.",
          "Consumo de cerca de 5 ml de soro fisiológico por minuto.",
          "Jato frio, portátil e sem necessidade de energia fixa.",
        ],
      },
      {
        title: "Aplicações",
        items: [
          "Queimaduras, feridas infectadas e pós-operatórias.",
          "Úlcera do pé diabético, por pressão, venosa ou arterial.",
          "Fasciíte necrosante e abscesso perianal.",
        ],
      },
    ],
    entries: [
      {
        id: "cleanup-resumo",
        question: "O que é o CleanUp?",
        answer:
          "O CleanUp é um desbridador e irrigador de feridas que converte soro fisiológico em microgotas para limpeza e remoção de tecido necrótico e resíduos.",
        keywords: ["o que e", "cleanup", "desbridador", "irrigador", "feridas", "resumo"],
        suggested: true,
      },
      {
        id: "cleanup-pressao",
        question: "Qual a pressão de trabalho do CleanUp?",
        answer:
          "A pressão pode ser ajustada de 4 a 15 psi, conforme o tipo de ferida e o objetivo do procedimento.",
        keywords: ["pressao", "psi", "4 a 15", "ajustavel"],
        suggested: true,
      },
      {
        id: "cleanup-indicacoes",
        question: "Quais feridas podem ser tratadas?",
        answer:
          "O material cita queimaduras, feridas infectadas e pós-operatórias, úlceras do pé diabético, por pressão, venosas e arteriais, fasciíte necrosante e abscesso perianal.",
        keywords: ["indicacoes", "queimadura", "ulcera", "diabetico", "pressao", "fasciite"],
        suggested: true,
      },
      {
        id: "cleanup-uso",
        question: "Como o jato deve ser aplicado?",
        answer:
          "O material orienta manter o jato a 90° da superfície e a cerca de 4 mm de distância, cobrindo de 2 a 3 cm² por minuto.",
        keywords: ["uso", "angulo", "90", "distancia", "4 mm", "aplicacao"],
      },
    ],
  }),

  "osteovac-desbridamento-osseo": knowledge({
    slug: "osteovac-desbridamento-osseo",
    sourceNote: "Resumo baseado no material OsteoVac da Luniv.",
    summary: [
      {
        title: "O que é",
        items: [
          "Dispositivo estéril e descartável para desbridamento ósseo com aspiração.",
          "Projetado para remoção controlada de osso esponjoso comprometido.",
        ],
      },
      {
        title: "Características",
        items: [
          "Câmara translúcida com janela de visualização em tempo real.",
          "Haste de desobstrução para manter a aspiração.",
          "Compatível com sistemas de vácuo hospitalar padrão.",
          "Diâmetros de 5 mm, 6 mm, 8 mm e 9 mm.",
        ],
      },
      {
        title: "Indicações",
        items: [
          "Osteomielite aguda ou crônica.",
          "Necrose e infecção óssea.",
          "Desbridamento de fraturas e traumas.",
          "Apoio a cirurgias ortopédicas e de prótese.",
          "Curetagem e biópsia de tumores e cistos.",
        ],
      },
    ],
    entries: [
      {
        id: "osteovac-resumo",
        question: "O que é o OsteoVac?",
        answer:
          "O OsteoVac é um sistema estéril e descartável para desbridamento ósseo com aspiração, indicado para remoção de osso infectado ou necrótico.",
        keywords: ["o que e", "osteovac", "desbridamento", "osseo", "aspiracao", "resumo"],
        suggested: true,
      },
      {
        id: "osteovac-diametros",
        question: "Quais diâmetros estão disponíveis?",
        answer: "O sistema está disponível em 5 mm, 6 mm, 8 mm e 9 mm.",
        keywords: ["diametros", "5 mm", "6 mm", "8 mm", "9 mm", "tamanhos"],
        suggested: true,
      },
      {
        id: "osteovac-indicacoes",
        question: "Quais são as indicações do OsteoVac?",
        answer:
          "O material indica osteomielite, necrose e infecção óssea, desbridamento de fraturas e traumas, apoio a cirurgias ortopédicas e de prótese, além de curetagem e biópsia.",
        keywords: ["indicacoes", "osteomielite", "necrose", "infeccao", "fratura", "biopsia"],
        suggested: true,
      },
      {
        id: "osteovac-componentes",
        question: "Quais são os componentes do sistema?",
        answer:
          "O sistema inclui cânula de aspiração óssea com extensão para vácuo e haste de desobstrução para limpeza da câmara durante o procedimento.",
        keywords: ["componentes", "canula", "extensao", "vacuo", "haste", "desobstrucao"],
      },
    ],
  }),

  "rapidlink-sistema-reparo-meniscal": knowledge({
    slug: "rapidlink-sistema-reparo-meniscal",
    sourceNote: "Resumo baseado no folheto e na técnica cirúrgica do RapidLink.",
    summary: [
      {
        title: "O que é",
        items: [
          "Sistema all-inside para reparo meniscal.",
          "Utiliza implantes de PEEK e fio WilSuture Ultra #2-0.",
        ],
      },
      {
        title: "Características",
        items: [
          "Nó deslizante pré-amarrado, sem nós intra-articulares.",
          "Ponteiras reta, curva 17° e curva reversa 5°.",
          "Tubo limitador de profundidade e cursor de ativação T2.",
          "Implantação passiva T1 e ativa T2.",
        ],
      },
      {
        title: "Indicações",
        items: [
          "Reparo de menisco.",
          "Procedimentos de transplante de aloenxerto.",
        ],
      },
    ],
    entries: [
      {
        id: "rapidlink-resumo",
        question: "O que é o RapidLink?",
        answer:
          "O RapidLink é um sistema all-inside para reparo meniscal, com implantes de PEEK, sutura WilSuture Ultra #2-0 e nó deslizante pré-amarrado.",
        keywords: ["o que e", "rapidlink", "menisco", "meniscal", "all inside", "resumo"],
        suggested: true,
      },
      {
        id: "rapidlink-modelos",
        question: "Quais modelos de ponta estão disponíveis?",
        answer:
          "O sistema está disponível com ponta reta, curva 17° e curva reversa 5°, com os códigos 800100400, 800100500 e 800100600.",
        keywords: ["modelos", "ponta", "reta", "curva", "reversa", "800100400", "800100500", "800100600"],
        suggested: true,
      },
      {
        id: "rapidlink-tecnica",
        question: "Como funciona a implantação T1 e T2?",
        answer:
          "O material descreve implantação passiva T1 e ativa T2. O limitador de profundidade é ajustado após a medição da lesão, e o cursor ativa o implante T2.",
        keywords: ["t1", "t2", "tecnica", "implantacao", "limitador", "profundidade"],
        suggested: true,
      },
      {
        id: "rapidlink-contraindicacoes",
        question: "Quais contraindicações são descritas no material?",
        answer:
          "O material cita condições patológicas nos tecidos moles que impeçam a fixação segura do dispositivo e hipersensibilidade conhecida ao material do implante.",
        keywords: ["contraindicacao", "contraindicacoes", "tecidos moles", "hipersensibilidade", "implante"],
      },
      {
        id: "rapidlink-video",
        question: "Existe vídeo do RapidLink?",
        answer:
          "Sim. A página do produto RapidLink inclui um vídeo demonstrativo do sistema, além do folheto e da técnica cirúrgica.",
        keywords: ["video", "demonstrativo", "assistir", "rapidlink"],
        suggested: true,
      },
    ],
  }),

  "twinaccord-empurrador-cortador-sutura": knowledge({
    slug: "twinaccord-empurrador-cortador-sutura",
    sourceNote: "Resumo baseado no folheto RapidLink e TwinAccord.",
    summary: [
      {
        title: "O que é",
        items: [
          "Empurrador de nó e cortador de sutura descartável.",
          "Usado em conjunto com o sistema de reparo meniscal.",
        ],
      },
      {
        title: "Características",
        items: [
          "Borda em arco para eficiência de corte.",
          "Revestimento de nitreto de titânio.",
          "Adequado para suturas #2-0 e #0.",
        ],
      },
    ],
    entries: [
      {
        id: "twinaccord-resumo",
        question: "O que é o TwinAccord?",
        answer:
          "O TwinAccord é um empurrador de nó e cortador de sutura descartável, com borda em arco e revestimento de nitreto de titânio.",
        keywords: ["o que e", "twinaccord", "empurrador", "cortador", "sutura", "resumo"],
        suggested: true,
      },
      {
        id: "twinaccord-suturas",
        question: "Quais suturas o TwinAccord corta?",
        answer: "O instrumento é adequado para o corte de suturas #2-0 e #0.",
        keywords: ["suturas", "2-0", "0", "corte"],
        suggested: true,
      },
      {
        id: "twinaccord-codigo",
        question: "Qual é o código do TwinAccord?",
        answer: "O código informado no material é 810600200.",
        keywords: ["codigo", "810600200", "referencia"],
      },
      {
        id: "twinaccord-video",
        question: "Existe vídeo do RapidLink e TwinAccord?",
        answer:
          "Sim. A página do TwinAccord inclui o vídeo demonstrativo do sistema RapidLink, utilizado com o apoio do TwinAccord no reparo meniscal.",
        keywords: ["video", "demonstrativo", "rapidlink", "twinaccord", "assistir"],
        suggested: true,
      },
    ],
  }),

  "equipo-irrigacao-flosteady-aequ10": knowledge({
    slug: "equipo-irrigacao-flosteady-aequ10",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      {
        title: "O que é",
        items: [
          "Equipo de irrigação para uso com bomba de infusão.",
          "Compatível com Stryker Flosteady.",
        ],
      },
      {
        title: "Aplicação",
        items: [
          "Cirurgias artroscópicas e histeroscópicas.",
          "Proporciona distensão da articulação e irrigação.",
          "Auxilia na visibilidade e na manipulação dos instrumentais.",
        ],
      },
    ],
    entries: [
      {
        id: "flosteady-resumo",
        question: "O que é o Equipo de Irrigação Flosteady?",
        answer:
          "É um equipo de irrigação compatível com Stryker Flosteady, utilizado com bomba de infusão em cirurgias artroscópicas e histeroscópicas.",
        keywords: ["o que e", "flosteady", "equipo", "irrigacao", "artroscopia", "resumo"],
        suggested: true,
      },
      {
        id: "flosteady-compatibilidade",
        question: "Com qual sistema o equipo é compatível?",
        answer: "O equipo é compatível com Stryker Flosteady e tem o código AEQU10.",
        keywords: ["compatibilidade", "stryker", "flosteady", "aequ10", "codigo"],
        suggested: true,
      },
      {
        id: "flosteady-uso",
        question: "Em quais cirurgias o equipo é utilizado?",
        answer:
          "O material indica uso em cirurgias artroscópicas e histeroscópicas, em conjunto com a bomba de infusão.",
        keywords: ["uso", "cirurgias", "artroscopicas", "histeroscopicas", "bomba"],
        suggested: true,
      },
    ],
  }),

  "neuragen-guia-de-nervo": knowledge({
    slug: "neuragen-guia-de-nervo",
    sourceNote: "Resumo baseado no guia NeuraGen e NeuraWrap da Integra.",
    summary: [
      {
        title: "O que é",
        items: [
          "Guia de nervo de colágeno tipo I absorvível.",
          "Cria um conduto para o crescimento axonal em lacunas nervosas.",
        ],
      },
      {
        title: "Características",
        items: [
          "Colágeno tipo I altamente purificado.",
          "Estrutura porosa e membrana semipermeável.",
          "Completamente absorvível.",
        ],
      },
      {
        title: "Tamanhos",
        items: [
          "Diâmetros de 1,5 mm a 7 mm.",
          "Comprimentos de 2 cm e 3 cm.",
        ],
      },
    ],
    entries: [
      {
        id: "neuragen-resumo",
        question: "O que é o NeuraGen?",
        answer:
          "O NeuraGen é um guia de nervo de colágeno absorvível que cria um conduto para o crescimento axonal em lacunas de nervos periféricos.",
        keywords: ["o que e", "neuragen", "guia de nervo", "colageno", "nervo periferico", "resumo"],
        suggested: true,
      },
      {
        id: "neuragen-tamanhos",
        question: "Quais tamanhos estão disponíveis?",
        answer:
          "O guia está disponível com diâmetros de 1,5 mm a 7 mm e comprimentos de 2 cm e 3 cm.",
        keywords: ["tamanhos", "diametros", "1,5", "7 mm", "2 cm", "3 cm"],
        suggested: true,
      },
      {
        id: "neuragen-material",
        question: "Qual é o material do NeuraGen?",
        answer:
          "O NeuraGen é feito de colágeno tipo I altamente purificado, com estrutura porosa e membrana semipermeável, e é completamente absorvível.",
        keywords: ["material", "colageno", "tipo i", "absorvivel", "poroso"],
        suggested: true,
      },
      {
        id: "neuragen-indicacoes",
        question: "Para que o NeuraGen é indicado?",
        answer:
          "O material indica o guia para reparo de nervos periféricos e para substituir o enxerto de nervo em lacunas de curto intervalo.",
        keywords: ["indicacoes", "reparo", "nervo", "enxerto", "lacuna"],
      },
    ],
  }),

  "neurawrap-protetor-de-nervo": knowledge({
    slug: "neurawrap-protetor-de-nervo",
    sourceNote: "Resumo baseado no guia NeuraGen e NeuraWrap da Integra.",
    summary: [
      {
        title: "O que é",
        items: [
          "Protetor de nervo de colágeno absorvível.",
          "Possui fenda longitudinal para facilitar a colocação sobre o nervo.",
        ],
      },
      {
        title: "Características",
        items: [
          "Invólucro não constritivo e resistente à compressão.",
          "Membrana semipermeável.",
          "Completamente absorvível.",
        ],
      },
      {
        title: "Tamanhos",
        items: [
          "Diâmetros de 3 mm, 5 mm, 7 mm e 10 mm.",
          "Comprimentos de 2 cm e 4 cm.",
        ],
      },
    ],
    entries: [
      {
        id: "neurawrap-resumo",
        question: "O que é o NeuraWrap?",
        answer:
          "O NeuraWrap é um protetor de nervo de colágeno absorvível que envolve nervos periféricos lesionados, com fenda longitudinal para facilitar a colocação.",
        keywords: ["o que e", "neurawrap", "protetor", "nervo", "colageno", "resumo"],
        suggested: true,
      },
      {
        id: "neurawrap-tamanhos",
        question: "Quais tamanhos estão disponíveis?",
        answer:
          "O protetor está disponível com diâmetros de 3 mm, 5 mm, 7 mm e 10 mm, nos comprimentos de 2 cm e 4 cm.",
        keywords: ["tamanhos", "diametros", "3 mm", "5 mm", "7 mm", "10 mm", "2 cm", "4 cm"],
        suggested: true,
      },
      {
        id: "neurawrap-indicacoes",
        question: "Para que o NeuraWrap é indicado?",
        answer:
          "O material indica proteção de nervos periféricos lesionados, neurólise e prevenção de aderências e formação de neuroma.",
        keywords: ["indicacoes", "protecao", "neuro", "neurolise", "neuroma", "aderencia"],
        suggested: true,
      },
    ],
  }),

  "kit-vertebroplastia": knowledge({
    slug: "kit-vertebroplastia",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      {
        title: "O que é",
        items: [
          "Kit para vertebroplastia com componentes para preparo e injeção do cimento.",
          "Inclui cânula, agulha para biópsia, seringa de alta pressão, tubo de conexão, cuba, espátula e conector Luer Lock.",
        ],
      },
      {
        title: "Modelos",
        items: [
          "Kit para Vertebroplastia Unilateral 9G/15 cm.",
          "Kit para Vertebroplastia Bilateral 9G/15 cm.",
        ],
      },
      {
        title: "Características",
        items: [
          "Aço inoxidável AISI 304.",
          "Produto de uso único, apirogênico e livre de látex.",
        ],
      },
    ],
    entries: [
      {
        id: "vertebroplastia-resumo",
        question: "O que é o Kit para Vertebroplastia?",
        answer:
          "É um kit estéril para vertebroplastia com cânula, agulha de biópsia, seringa de alta pressão, tubo de conexão, cuba, espátula e conector Luer Lock.",
        keywords: ["o que e", "vertebroplastia", "kit", "coluna", "cimento", "resumo"],
        suggested: true,
      },
      {
        id: "vertebroplastia-modelos",
        question: "Quais modelos estão disponíveis?",
        answer:
          "O catálogo lista os modelos unilateral e bilateral, ambos 9G/15 cm.",
        keywords: ["modelos", "unilateral", "bilateral", "9g", "15 cm"],
        suggested: true,
      },
      {
        id: "vertebroplastia-indicacoes",
        question: "Qual é a indicação do kit?",
        answer: "O kit é indicado para o tratamento de fraturas por compressão vertebral.",
        keywords: ["indicacao", "fratura", "compressao", "vertebral"],
      },
    ],
  }),

  "kit-discografia-exact-disk": knowledge({
    slug: "kit-discografia-exact-disk",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      {
        title: "O que é",
        items: [
          "Kit para discografia com cânula guia, cânula introdutora e insuflador mecânico de alta pressão.",
          "Inclui torneira de 3 vias e conector Luer Lock.",
        ],
      },
      {
        title: "Aplicação",
        items: [
          "Avaliação de doenças degenerativas e danos estruturais nos discos intervertebrais.",
          "Diferenciação de discos sintomáticos e assintomáticos por meio do escape de contraste.",
          "Indicação de procedimentos minimamente invasivos intradiscais.",
        ],
      },
    ],
    entries: [
      {
        id: "discografia-resumo",
        question: "O que é o Kit de Discografia Exact Disk?",
        answer:
          "É um kit com cânulas, insuflador de alta pressão, torneira de 3 vias e conector Luer Lock para avaliação intradiscal.",
        keywords: ["o que e", "discografia", "exact disk", "disco", "coluna", "resumo"],
        suggested: true,
      },
      {
        id: "discografia-componentes",
        question: "Quais componentes acompanham o kit?",
        answer:
          "O kit inclui cânula guia, cânula introdutora, insuflador mecânico de alta pressão com sistema de leitura, torneira de 3 vias e conector Luer Lock.",
        keywords: ["componentes", "canula guia", "introdutora", "insuflador", "luer"],
        suggested: true,
      },
      {
        id: "discografia-indicacoes",
        question: "Para que serve a discografia?",
        answer:
          "O material indica avaliação de discos intervertebrais e apoio à indicação de procedimentos minimamente invasivos intradiscais, como a discoanalgesia.",
        keywords: ["indicacoes", "discoanalgesia", "diagnostico", "disco", "contraste"],
      },
    ],
  }),

  "cimento-osseo-subiton-vtp": knowledge({
    slug: "cimento-osseo-subiton-vtp",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      {
        title: "O que é",
        items: [
          "Cimento ósseo acrílico para vertebroplastia.",
          "Apresenta baixa temperatura de polimerização e alta radiopacidade.",
        ],
      },
      {
        title: "Composição e manuseio",
        items: [
          "40% de sulfato de bário.",
          "Baixa viscosidade inicial.",
          "Longo tempo de trabalho.",
        ],
      },
      {
        title: "Indicações",
        items: [
          "Preenchimento de corpos vertebrais com osteoporose.",
          "Infiltrações tumorais benignas ou malignas.",
          "Malformações vasculares e casos selecionados de trauma.",
        ],
      },
    ],
    entries: [
      {
        id: "subiton-vtp-resumo",
        question: "O que é o Subiton VTP?",
        answer:
          "O Subiton VTP é um cimento ósseo acrílico para vertebroplastia, com baixa temperatura de polimerização, alta radiopacidade e 40% de sulfato de bário.",
        keywords: ["o que e", "subiton", "vtp", "cimento", "vertebroplastia", "resumo"],
        suggested: true,
      },
      {
        id: "subiton-vtp-composicao",
        question: "Qual a composição do Subiton VTP?",
        answer:
          "O material informa 40% de sulfato de bário, baixa viscosidade inicial e longo tempo de trabalho.",
        keywords: ["composicao", "sulfato de bario", "40", "viscosidade", "tempo de trabalho"],
        suggested: true,
      },
      {
        id: "subiton-vtp-indicacoes",
        question: "Quais são as indicações do Subiton VTP?",
        answer:
          "O cimento é indicado para preenchimento de corpos vertebrais com osteoporose, infiltrações tumorais, malformações vasculares e casos selecionados de trauma.",
        keywords: ["indicacoes", "osteoporose", "tumor", "malformacao", "trauma"],
        suggested: true,
      },
    ],
  }),

  "kit-cifoplastia": knowledge({
    slug: "kit-cifoplastia",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      {
        title: "O que é",
        items: [
          "Sistema para cifoplastia com balões, manômetros, cânulas e seringa de vácuo.",
          "Auxilia na estabilização de fraturas vertebrais e na restauração da altura do corpo vertebral.",
        ],
      },
      {
        title: "Composição",
        items: [
          "Dois manômetros analógicos e dois balões de alta resistência.",
          "Cânulas de acesso, fios guia, agulha para biópsia e mandril.",
          "Seringa de vácuo com travamento automático.",
        ],
      },
      {
        title: "Modelos",
        items: ["Cifoplastia 10 mm e Cifoplastia 15 mm."],
      },
    ],
    entries: [
      {
        id: "cifoplastia-resumo",
        question: "O que é o Kit de Cifoplastia?",
        answer:
          "É um sistema com balões, manômetros, cânulas e seringa de vácuo para estabilização de fraturas vertebrais e restauração da altura do corpo vertebral.",
        keywords: ["o que e", "cifoplastia", "kit", "vertebra", "balao", "resumo"],
        suggested: true,
      },
      {
        id: "cifoplastia-composicao",
        question: "Quais componentes acompanham o kit?",
        answer:
          "O kit inclui dois manômetros, dois balões, cânulas de acesso e dilatadoras, fios guia, agulha para biópsia, mandril e seringa de vácuo.",
        keywords: ["componentes", "manometros", "baloes", "canulas", "seringa", "vacuo"],
        suggested: true,
      },
      {
        id: "cifoplastia-indicacoes",
        question: "Para que a cifoplastia é indicada?",
        answer:
          "O material indica correção de deformidades e restauração da altura do corpo vertebral.",
        keywords: ["indicacoes", "deformidade", "altura", "vertebra"],
      },
    ],
  }),

  "kit-biopsia-vertebral": knowledge({
    slug: "kit-biopsia-vertebral",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      {
        title: "O que é",
        items: [
          "Kit para coleta de tecido ósseo ou medular em pacientes com tumor ou infecção vertebral.",
          "Utiliza cânula ETR para abordagem minimamente invasiva.",
        ],
      },
      {
        title: "Aplicação",
        items: [
          "Avaliação citológica e histológica.",
          "Coleta rápida e minimamente invasiva.",
        ],
      },
    ],
    entries: [
      {
        id: "biopsia-vertebral-resumo",
        question: "O que é o Kit de Biópsia Vertebral?",
        answer:
          "É um kit com cânula ETR para coleta de tecido ósseo ou medular em pacientes com tumor ou infecção vertebral.",
        keywords: ["o que e", "biopsia", "vertebral", "canula etr", "resumo"],
        suggested: true,
      },
      {
        id: "biopsia-vertebral-indicacoes",
        question: "Para que o kit é indicado?",
        answer:
          "O kit é indicado para coleta de amostras de tecido ósseo ou medular para avaliação citológica e histológica.",
        keywords: ["indicacoes", "coleta", "tecido", "citologia", "histologia"],
        suggested: true,
      },
      {
        id: "biopsia-vertebral-vantagem",
        question: "Qual a vantagem da cânula ETR?",
        answer:
          "O material descreve coleta rápida e minimamente invasiva, sem operação de desvio dolorosa.",
        keywords: ["vantagem", "etr", "rapida", "minimamente invasiva"],
      },
    ],
  }),

  "kit-aspiracao-irrigacao-cirurgica": knowledge({
    slug: "kit-aspiracao-irrigacao-cirurgica",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      {
        title: "O que é",
        items: [
          "Kit descartável de aspiração cirúrgica com sistema de irrigação.",
          "Possui sonda interna auto-limpante.",
        ],
      },
      {
        title: "Características",
        items: [
          "Tubo flexível e versátil.",
          "Produto apirogênico, de uso único e livre de látex.",
          "Modelos 2,0 x 130 mm e 4,0 x 130 mm.",
        ],
      },
      {
        title: "Indicações",
        items: ["Cirurgias de crânio, coluna e hipófise."],
      },
    ],
    entries: [
      {
        id: "aspiracao-irrigacao-resumo",
        question: "O que é o Kit de Aspiração e Irrigação?",
        answer:
          "É um dispositivo descartável de aspiração auto-limpante com sistema de irrigação, usado em cirurgias de crânio, coluna e hipófise.",
        keywords: ["o que e", "aspiracao", "irrigacao", "cirurgica", "auto limpante", "resumo"],
        suggested: true,
      },
      {
        id: "aspiracao-irrigacao-modelos",
        question: "Quais modelos estão disponíveis?",
        answer: "O catálogo lista os modelos 2,0 x 130 mm e 4,0 x 130 mm.",
        keywords: ["modelos", "2,0", "4,0", "130 mm", "tamanhos"],
        suggested: true,
      },
      {
        id: "aspiracao-irrigacao-indicacoes",
        question: "Em quais cirurgias o kit é indicado?",
        answer: "O kit é indicado para cirurgias de crânio, coluna e hipófise.",
        keywords: ["indicacoes", "cranio", "coluna", "hipofise"],
      },
    ],
  }),

  "lamina-pro-cut": knowledge({
    slug: "lamina-pro-cut",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      {
        title: "O que é",
        items: [
          "Lâmina descartável para cortes precisos em cirurgia aberta e endoscópica da base do crânio.",
          "Disponível nas versões reta e angulada de 3,2 mm.",
        ],
      },
      {
        title: "Características",
        items: [
          "Aço inoxidável de alto padrão.",
          "Esterilizada por radiação gama.",
          "Produto de uso único e apirogênico.",
        ],
      },
      {
        title: "Indicações",
        items: [
          "Microcirurgias neurológicas.",
          "Discectomias e ressecção de tumores.",
          "Aneurismas, AVMs e descompressões microvasculares.",
          "Dissecção de nervos e vasos.",
        ],
      },
    ],
    entries: [
      {
        id: "pro-cut-resumo",
        question: "O que é a Lâmina Pró-Cut?",
        answer:
          "É uma lâmina descartável de aço inoxidável para cortes precisos em cirurgia aberta e endoscópica da base do crânio, disponível reta e angulada.",
        keywords: ["o que e", "pro cut", "lamina", "cranio", "resumo"],
        suggested: true,
      },
      {
        id: "pro-cut-modelos",
        question: "Quais modelos estão disponíveis?",
        answer: "A lâmina está disponível em 3,2 mm reta e 3,2 mm angulada.",
        keywords: ["modelos", "3,2", "reta", "angulada"],
        suggested: true,
      },
      {
        id: "pro-cut-indicacoes",
        question: "Quais são as indicações da Lâmina Pró-Cut?",
        answer:
          "O material cita microcirurgias neurológicas, discectomias, ressecção de tumores, aneurismas, AVMs, descompressões microvasculares e dissecção de nervos e vasos.",
        keywords: ["indicacoes", "neurologia", "discectomia", "tumor", "aneurisma", "avm"],
        suggested: true,
      },
    ],
  }),

  "pontas-de-piezo": knowledge({
    slug: "pontas-de-piezo",
    sourceNote: "Resumo baseado no manual das Pontas de Piezo.",
    summary: [
      {
        title: "O que é",
        items: [
          "Família de insertos para aparelhos de micro vibração ultrassônica.",
          "Destinados a cortar, perfurar, descascar e polir ossos e tecidos rígidos.",
        ],
      },
      {
        title: "Características",
        items: [
          "Aço inoxidável AISI 420B.",
          "Compatíveis com MECTRON, NSK, Woodpecker e SATELEC.",
          "Estéreis por óxido de etileno e recomendadas para uso único.",
        ],
      },
      {
        title: "Modelos",
        items: [
          "US1, US1L, US1R, US2, US5, US6, US6L, US6R.",
          "USN3, USN4, USN7, USN8, BS1, UL1, UL2, UL3, UL4, UP6 e US9.",
        ],
      },
    ],
    entries: [
      {
        id: "piezo-resumo",
        question: "O que são as Pontas de Piezo?",
        answer:
          "São insertos de aço inoxidável para aparelhos de micro vibração ultrassônica, usados para cortar, perfurar, descascar e polir ossos e tecidos rígidos.",
        keywords: ["o que e", "ponta de piezo", "piezo", "ultrassom", "osso", "resumo"],
        suggested: true,
      },
      {
        id: "piezo-compatibilidade",
        question: "Com quais equipamentos as pontas são compatíveis?",
        answer:
          "O manual informa compatibilidade com equipamentos MECTRON, NSK, Woodpecker e SATELEC.",
        keywords: ["compatibilidade", "mectron", "nsk", "woodpecker", "satelec"],
        suggested: true,
      },
      {
        id: "piezo-modelos",
        question: "Quais modelos de ponta existem?",
        answer:
          "A linha inclui modelos como US1, US1L, US1R, US2, US5, US6, US6L, US6R, USN3, USN4, BS1, UL1 a UL4, UP6, US9 e USN7/8.",
        keywords: ["modelos", "us1", "us2", "us6", "ul1", "up6", "us9"],
        suggested: true,
      },
      {
        id: "piezo-indicacoes",
        question: "Para que as pontas são indicadas?",
        answer:
          "O material indica cortes ósseos, osteotomias, cirurgia maxilofacial, otorrinolaringologia e extração de enxertos ósseos.",
        keywords: ["indicacoes", "osteotomia", "maxilofacial", "otorrino", "enxerto"],
      },
    ],
  }),

  "canulas-inovo-bloqueio-radiofrequencia": knowledge({
    slug: "canulas-inovo-bloqueio-radiofrequencia",
    sourceNote: "Resumo baseado no portfólio de cânulas para bloqueio e radiofrequência.",
    limited: true,
    summary: [
      {
        title: "O que é",
        items: [
          "Linha de cânulas e introdutores para bloqueio de dor, radiofrequência, rizotomia e injeção.",
          "Inclui modelos retos e curvos, com diferentes comprimentos e calibres.",
        ],
      },
      {
        title: "Modelos citados",
        items: [
          "Introdutores canulados XEPRF TOP de 60, 100 e 150 mm.",
          "Kits Evo Human e Evo Plus.",
          "Cânulas para radiofrequência retas e curvas.",
          "Cânulas para rizotomia e injeção.",
        ],
      },
      {
        title: "Aplicações",
        items: [
          "Bloqueio de nervos periféricos e facetários.",
          "Bloqueio transforaminal e injeção de anestésico.",
          "Radiofrequência e rizotomia.",
          "Procedimentos guiados por ultrassom ou fluoroscopia.",
        ],
      },
    ],
    entries: [
      {
        id: "canulas-inovo-resumo",
        question: "O que é a linha de Cânulas Inovo?",
        answer:
          "É uma linha de cânulas e introdutores para bloqueio de dor, radiofrequência, rizotomia e injeção, com modelos retos e curvos.",
        keywords: ["o que e", "canulas", "inovo", "bloqueio", "radiofrequencia", "resumo"],
        suggested: true,
      },
      {
        id: "canulas-inovo-modelos",
        question: "Quais modelos e medidas são citados?",
        answer:
          "O portfólio cita introdutores XEPRF TOP de 60, 100 e 150 mm, kits Evo Human e Evo Plus, além de cânulas para radiofrequência, rizotomia e injeção.",
        keywords: ["modelos", "medidas", "xeprf", "60", "100", "150", "evo human", "evo plus"],
        suggested: true,
      },
      {
        id: "canulas-inovo-aplicacoes",
        question: "Para quais procedimentos a linha é indicada?",
        answer:
          "O material indica bloqueios de nervos periféricos e facetários, bloqueio transforaminal, radiofrequência, rizotomia e injeção de anestésico.",
        keywords: ["aplicacoes", "bloqueio", "nervo", "facetario", "transforaminal", "rizotomia"],
        suggested: true,
      },
      {
        id: "canulas-inovo-guia",
        question: "Os procedimentos podem ser guiados por imagem?",
        answer:
          "Sim. O material cita procedimentos guiados por ultrassom ou fluoroscopia.",
        keywords: ["ultrassom", "fluoroscopia", "guia", "imagem"],
      },
    ],
  }),

  "broca-cortante-esferica": knowledge({
    slug: "broca-cortante-esferica",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca descartável para desbaste agressivo de ossos e cartilagens, remoção de tumores osteocartilaginosos e descompressões de estruturas nervosas ou vasculares.",
      ] },
      { title: "Indicações", items: [
        "Neurocirurgia",
        "Cirurgia ortopédica e de coluna",
        "Descompressão óssea",
        "Preparo para implantes",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 0,6 mm a 7,0 mm",
        "Material: Aço inoxidável",
        "Esterilização: Óxido de etileno",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-cortante-esferica-resumo",
        question: "O que é o Broca Cortante Esférica?",
        answer: "Broca descartável para desbaste agressivo de ossos e cartilagens, remoção de tumores osteocartilaginosos e descompressões de estruturas nervosas ou vasculares.",
        keywords: ["broca", "cortante", "esf", "rica", "broca cortante esferica", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-cortante-esferica-especificacoes",
        question: "Quais são as especificações técnicas do Broca Cortante Esférica?",
        answer: "As especificações informadas no material são: Diâmetros 0,6 mm a 7,0 mm; Material Aço inoxidável; Esterilização Óxido de etileno; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "cortante", "esf", "rica"],
        suggested: true,
      },
      {
        id: "broca-cortante-esferica-indicacoes",
        question: "Para que o Broca Cortante Esférica é indicado?",
        answer: "O material indica: Neurocirurgia; Cirurgia ortopédica e de coluna; Descompressão óssea; Preparo para implantes.",
        keywords: ["indicacoes", "aplicacoes", "broca", "cortante", "esf", "rica"],
        suggested: true,
      },
    ],
  }),

  "broca-diamantada-esferica": knowledge({
    slug: "broca-diamantada-esferica",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca diamantada para desbaste delicado, polimento e acabamento ósseo, inclusive em descompressões próximas a estruturas nervosas ou vasculares.",
      ] },
      { title: "Indicações", items: [
        "Acabamento ósseo",
        "Descompressão de estruturas nervosas ou vasculares",
        "Neurocirurgia",
        "Coluna",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 0,6 mm a 7,0 mm",
        "Material: Aço inoxidável",
        "Esterilização: Óxido de etileno",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-diamantada-esferica-resumo",
        question: "O que é o Broca Diamantada Esférica?",
        answer: "Broca diamantada para desbaste delicado, polimento e acabamento ósseo, inclusive em descompressões próximas a estruturas nervosas ou vasculares.",
        keywords: ["broca", "diamantada", "esf", "rica", "broca diamantada esferica", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-diamantada-esferica-especificacoes",
        question: "Quais são as especificações técnicas do Broca Diamantada Esférica?",
        answer: "As especificações informadas no material são: Diâmetros 0,6 mm a 7,0 mm; Material Aço inoxidável; Esterilização Óxido de etileno; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "diamantada", "esf", "rica"],
        suggested: true,
      },
      {
        id: "broca-diamantada-esferica-indicacoes",
        question: "Para que o Broca Diamantada Esférica é indicado?",
        answer: "O material indica: Acabamento ósseo; Descompressão de estruturas nervosas ou vasculares; Neurocirurgia; Coluna.",
        keywords: ["indicacoes", "aplicacoes", "broca", "diamantada", "esf", "rica"],
        suggested: true,
      },
    ],
  }),

  "broca-cortante-acorn": knowledge({
    slug: "broca-cortante-acorn",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca de formato Acorn para desbaste ósseo preciso, com menos vibração e corte suave em neurocirurgia, ortopedia e coluna.",
      ] },
      { title: "Indicações", items: [
        "Neurocirurgia",
        "Cirurgia ortopédica",
        "Cirurgia de coluna",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 5,0 mm e 6,0 mm",
        "Material: Aço inoxidável",
        "Esterilização: Óxido de etileno",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-cortante-acorn-resumo",
        question: "O que é o Broca Cortante Acorn?",
        answer: "Broca de formato Acorn para desbaste ósseo preciso, com menos vibração e corte suave em neurocirurgia, ortopedia e coluna.",
        keywords: ["broca", "cortante", "acorn", "broca cortante acorn", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-cortante-acorn-especificacoes",
        question: "Quais são as especificações técnicas do Broca Cortante Acorn?",
        answer: "As especificações informadas no material são: Diâmetros 5,0 mm e 6,0 mm; Material Aço inoxidável; Esterilização Óxido de etileno; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "cortante", "acorn", "broca cortante acorn"],
        suggested: true,
      },
      {
        id: "broca-cortante-acorn-indicacoes",
        question: "Para que o Broca Cortante Acorn é indicado?",
        answer: "O material indica: Neurocirurgia; Cirurgia ortopédica; Cirurgia de coluna.",
        keywords: ["indicacoes", "aplicacoes", "broca", "cortante", "acorn", "broca cortante acorn"],
        suggested: true,
      },
    ],
  }),

  "broca-cortante-cabeca-fosforo": knowledge({
    slug: "broca-cortante-cabeca-fosforo",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca para remoções precisas de tecidos osteocartilaginosos em procedimentos minimamente invasivos da coluna, foraminotomias, craniotomias e base do crânio.",
      ] },
      { title: "Indicações", items: [
        "Coluna minimamente invasiva",
        "Foraminotomia",
        "Craniotomia Keyhole",
        "Base do crânio",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 1,8 mm a 4,0 mm",
        "Material: Aço inoxidável",
        "Esterilização: Óxido de etileno",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-cortante-cabeca-fosforo-resumo",
        question: "O que é o Broca Cortante Cabeça de Fósforo?",
        answer: "Broca para remoções precisas de tecidos osteocartilaginosos em procedimentos minimamente invasivos da coluna, foraminotomias, craniotomias e base do crânio.",
        keywords: ["broca", "cortante", "cabe", "a", "de", "f", "broca cortante cabeca fosforo", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-cortante-cabeca-fosforo-especificacoes",
        question: "Quais são as especificações técnicas do Broca Cortante Cabeça de Fósforo?",
        answer: "As especificações informadas no material são: Diâmetros 1,8 mm a 4,0 mm; Material Aço inoxidável; Esterilização Óxido de etileno; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "cortante", "cabe", "a"],
        suggested: true,
      },
      {
        id: "broca-cortante-cabeca-fosforo-indicacoes",
        question: "Para que o Broca Cortante Cabeça de Fósforo é indicado?",
        answer: "O material indica: Coluna minimamente invasiva; Foraminotomia; Craniotomia Keyhole; Base do crânio.",
        keywords: ["indicacoes", "aplicacoes", "broca", "cortante", "cabe", "a"],
        suggested: true,
      },
    ],
  }),

  "broca-diamantada-cabeca-fosforo": knowledge({
    slug: "broca-diamantada-cabeca-fosforo",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca diamantada de cabeça de fósforo para desbaste e acabamento em procedimentos minimamente invasivos da coluna e base do crânio.",
      ] },
      { title: "Indicações", items: [
        "Coluna minimamente invasiva",
        "Foraminotomia",
        "Craniotomia",
        "Acabamento ósseo",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 1,8 mm a 4,0 mm",
        "Material: Aço inoxidável",
        "Diamantação: Super agressiva (DSA)",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-diamantada-cabeca-fosforo-resumo",
        question: "O que é o Broca Diamantada Cabeça de Fósforo?",
        answer: "Broca diamantada de cabeça de fósforo para desbaste e acabamento em procedimentos minimamente invasivos da coluna e base do crânio.",
        keywords: ["broca", "diamantada", "cabe", "a", "de", "f", "broca diamantada cabeca fosforo", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-diamantada-cabeca-fosforo-especificacoes",
        question: "Quais são as especificações técnicas do Broca Diamantada Cabeça de Fósforo?",
        answer: "As especificações informadas no material são: Diâmetros 1,8 mm a 4,0 mm; Material Aço inoxidável; Diamantação Super agressiva (DSA); Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "diamantada", "cabe", "a"],
        suggested: true,
      },
      {
        id: "broca-diamantada-cabeca-fosforo-indicacoes",
        question: "Para que o Broca Diamantada Cabeça de Fósforo é indicado?",
        answer: "O material indica: Coluna minimamente invasiva; Foraminotomia; Craniotomia; Acabamento ósseo.",
        keywords: ["indicacoes", "aplicacoes", "broca", "diamantada", "cabe", "a"],
        suggested: true,
      },
    ],
  }),

  "broca-cortante-flexivel-skb": knowledge({
    slug: "broca-cortante-flexivel-skb",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca cortante flexível para desbaste ósseo agressivo e acesso à base do crânio e à hipófise.",
      ] },
      { title: "Indicações", items: [
        "Ressecção de base do crânio",
        "Procedimentos da hipófise",
        "Desbaste ósseo",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 1,5 mm a 5,0 mm",
        "Material: Aço inoxidável",
        "Esterilização: Óxido de etileno",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-cortante-flexivel-skb-resumo",
        question: "O que é o Broca Cortante Flexível SKB?",
        answer: "Broca cortante flexível para desbaste ósseo agressivo e acesso à base do crânio e à hipófise.",
        keywords: ["broca", "cortante", "flex", "vel", "skb", "broca cortante flexivel skb", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-cortante-flexivel-skb-especificacoes",
        question: "Quais são as especificações técnicas do Broca Cortante Flexível SKB?",
        answer: "As especificações informadas no material são: Diâmetros 1,5 mm a 5,0 mm; Material Aço inoxidável; Esterilização Óxido de etileno; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "cortante", "flex", "vel"],
        suggested: true,
      },
      {
        id: "broca-cortante-flexivel-skb-indicacoes",
        question: "Para que o Broca Cortante Flexível SKB é indicado?",
        answer: "O material indica: Ressecção de base do crânio; Procedimentos da hipófise; Desbaste ósseo.",
        keywords: ["indicacoes", "aplicacoes", "broca", "cortante", "flex", "vel"],
        suggested: true,
      },
    ],
  }),

  "broca-cortante-flexivel-cabeca-fosforo-skb": knowledge({
    slug: "broca-cortante-flexivel-cabeca-fosforo-skb",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca flexível de cabeça de fósforo para desbaste ósseo com precisão no acesso à base do crânio e à hipófise.",
      ] },
      { title: "Indicações", items: [
        "Base do crânio",
        "Hipófise",
        "Desbaste ósseo de precisão",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 1,5 mm a 5,0 mm",
        "Material: Aço inoxidável",
        "Esterilização: Óxido de etileno",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-cortante-flexivel-cabeca-fosforo-skb-resumo",
        question: "O que é o Broca Cortante Flexível Cabeça de Fósforo SKB?",
        answer: "Broca flexível de cabeça de fósforo para desbaste ósseo com precisão no acesso à base do crânio e à hipófise.",
        keywords: ["broca", "cortante", "flex", "vel", "cabe", "a", "broca cortante flexivel cabeca fosforo skb", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-cortante-flexivel-cabeca-fosforo-skb-especificacoes",
        question: "Quais são as especificações técnicas do Broca Cortante Flexível Cabeça de Fósforo SKB?",
        answer: "As especificações informadas no material são: Diâmetros 1,5 mm a 5,0 mm; Material Aço inoxidável; Esterilização Óxido de etileno; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "cortante", "flex", "vel"],
        suggested: true,
      },
      {
        id: "broca-cortante-flexivel-cabeca-fosforo-skb-indicacoes",
        question: "Para que o Broca Cortante Flexível Cabeça de Fósforo SKB é indicado?",
        answer: "O material indica: Base do crânio; Hipófise; Desbaste ósseo de precisão.",
        keywords: ["indicacoes", "aplicacoes", "broca", "cortante", "flex", "vel"],
        suggested: true,
      },
    ],
  }),

  "broca-diamantada-flexivel-skb": knowledge({
    slug: "broca-diamantada-flexivel-skb",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca diamantada flexível para abrasão, remoção de espículas e acabamento ósseo em acessos transesfenoidais.",
      ] },
      { title: "Indicações", items: [
        "Acabamento ósseo",
        "Acessos transesfenoidais",
        "Base do crânio",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 1,5 mm a 5,0 mm",
        "Material: Aço inoxidável",
        "Esterilização: Óxido de etileno",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-diamantada-flexivel-skb-resumo",
        question: "O que é o Broca Diamantada Flexível SKB?",
        answer: "Broca diamantada flexível para abrasão, remoção de espículas e acabamento ósseo em acessos transesfenoidais.",
        keywords: ["broca", "diamantada", "flex", "vel", "skb", "broca diamantada flexivel skb", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-diamantada-flexivel-skb-especificacoes",
        question: "Quais são as especificações técnicas do Broca Diamantada Flexível SKB?",
        answer: "As especificações informadas no material são: Diâmetros 1,5 mm a 5,0 mm; Material Aço inoxidável; Esterilização Óxido de etileno; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "diamantada", "flex", "vel"],
        suggested: true,
      },
      {
        id: "broca-diamantada-flexivel-skb-indicacoes",
        question: "Para que o Broca Diamantada Flexível SKB é indicado?",
        answer: "O material indica: Acabamento ósseo; Acessos transesfenoidais; Base do crânio.",
        keywords: ["indicacoes", "aplicacoes", "broca", "diamantada", "flex", "vel"],
        suggested: true,
      },
    ],
  }),

  "broca-diamantada-cabeca-fosforo-skb": knowledge({
    slug: "broca-diamantada-cabeca-fosforo-skb",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca diamantada flexível de cabeça de fósforo para abrasão agressiva e acabamento ósseo em acessos transesfenoidais.",
      ] },
      { title: "Indicações", items: [
        "Acessos transesfenoidais",
        "Acabamento ósseo",
        "Base do crânio",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 1,0 mm a 5,0 mm",
        "Material: Aço inoxidável",
        "Diamantação: Super agressiva (DSA)",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-diamantada-cabeca-fosforo-skb-resumo",
        question: "O que é o Broca Diamantada Cabeça de Fósforo SKB?",
        answer: "Broca diamantada flexível de cabeça de fósforo para abrasão agressiva e acabamento ósseo em acessos transesfenoidais.",
        keywords: ["broca", "diamantada", "cabe", "a", "de", "f", "broca diamantada cabeca fosforo skb", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-diamantada-cabeca-fosforo-skb-especificacoes",
        question: "Quais são as especificações técnicas do Broca Diamantada Cabeça de Fósforo SKB?",
        answer: "As especificações informadas no material são: Diâmetros 1,0 mm a 5,0 mm; Material Aço inoxidável; Diamantação Super agressiva (DSA); Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "diamantada", "cabe", "a"],
        suggested: true,
      },
      {
        id: "broca-diamantada-cabeca-fosforo-skb-indicacoes",
        question: "Para que o Broca Diamantada Cabeça de Fósforo SKB é indicado?",
        answer: "O material indica: Acessos transesfenoidais; Acabamento ósseo; Base do crânio.",
        keywords: ["indicacoes", "aplicacoes", "broca", "diamantada", "cabe", "a"],
        suggested: true,
      },
    ],
  }),

  "broca-cortante-bud": knowledge({
    slug: "broca-cortante-bud",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca para remoção controlada e progressiva de ossos e cartilagens, ampliação de óstios sinusais, mastoidectomias e osteoplastias.",
      ] },
      { title: "Indicações", items: [
        "Osteoplastia",
        "Mastoidectomia",
        "Ampliação de óstios sinusais",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 4,0 mm e 5,0 mm",
        "Comprimento total: 45,0 / 55,0 / 70,0 mm",
        "Material: Aço inoxidável",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-cortante-bud-resumo",
        question: "O que é o Broca Cortante Bud?",
        answer: "Broca para remoção controlada e progressiva de ossos e cartilagens, ampliação de óstios sinusais, mastoidectomias e osteoplastias.",
        keywords: ["broca", "cortante", "bud", "broca cortante bud", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-cortante-bud-especificacoes",
        question: "Quais são as especificações técnicas do Broca Cortante Bud?",
        answer: "As especificações informadas no material são: Diâmetros 4,0 mm e 5,0 mm; Comprimento total 45,0 / 55,0 / 70,0 mm; Material Aço inoxidável; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "cortante", "bud", "broca cortante bud"],
        suggested: true,
      },
      {
        id: "broca-cortante-bud-indicacoes",
        question: "Para que o Broca Cortante Bud é indicado?",
        answer: "O material indica: Osteoplastia; Mastoidectomia; Ampliação de óstios sinusais.",
        keywords: ["indicacoes", "aplicacoes", "broca", "cortante", "bud", "broca cortante bud"],
        suggested: true,
      },
    ],
  }),

  "broca-cortante-cilindrica": knowledge({
    slug: "broca-cortante-cilindrica",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca para remoção agressiva de tecido osteocartilaginoso em ressecções osteotumorais, grandes osteotomias e preparo de implantes.",
      ] },
      { title: "Indicações", items: [
        "Ressecções osteotumorais",
        "Osteotomias",
        "Preparo de implantes",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 4,0 mm e 5,0 mm",
        "Comprimento total: 45,0 / 55,0 / 70,0 mm",
        "Material: Aço inoxidável",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-cortante-cilindrica-resumo",
        question: "O que é o Broca Cortante Cilíndrica?",
        answer: "Broca para remoção agressiva de tecido osteocartilaginoso em ressecções osteotumorais, grandes osteotomias e preparo de implantes.",
        keywords: ["broca", "cortante", "cil", "ndrica", "broca cortante cilindrica", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-cortante-cilindrica-especificacoes",
        question: "Quais são as especificações técnicas do Broca Cortante Cilíndrica?",
        answer: "As especificações informadas no material são: Diâmetros 4,0 mm e 5,0 mm; Comprimento total 45,0 / 55,0 / 70,0 mm; Material Aço inoxidável; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "cortante", "cil", "ndrica"],
        suggested: true,
      },
      {
        id: "broca-cortante-cilindrica-indicacoes",
        question: "Para que o Broca Cortante Cilíndrica é indicado?",
        answer: "O material indica: Ressecções osteotumorais; Osteotomias; Preparo de implantes.",
        keywords: ["indicacoes", "aplicacoes", "broca", "cortante", "cil", "ndrica"],
        suggested: true,
      },
    ],
  }),

  "broca-cortante-oval": knowledge({
    slug: "broca-cortante-oval",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca oval para remoção controlada de ossos e cartilagens, descompressões e preparo para fixadores ósseos e implantes.",
      ] },
      { title: "Indicações", items: [
        "Descompressão",
        "Preparo para implantes",
        "Remoção óssea controlada",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 4,0 mm e 5,0 mm",
        "Comprimento total: 45,0 / 55,0 / 70,0 mm",
        "Material: Aço inoxidável",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-cortante-oval-resumo",
        question: "O que é o Broca Cortante Oval (Egg)?",
        answer: "Broca oval para remoção controlada de ossos e cartilagens, descompressões e preparo para fixadores ósseos e implantes.",
        keywords: ["broca", "cortante", "oval", "egg", "broca cortante oval", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-cortante-oval-especificacoes",
        question: "Quais são as especificações técnicas do Broca Cortante Oval (Egg)?",
        answer: "As especificações informadas no material são: Diâmetros 4,0 mm e 5,0 mm; Comprimento total 45,0 / 55,0 / 70,0 mm; Material Aço inoxidável; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "cortante", "oval", "egg"],
        suggested: true,
      },
      {
        id: "broca-cortante-oval-indicacoes",
        question: "Para que o Broca Cortante Oval (Egg) é indicado?",
        answer: "O material indica: Descompressão; Preparo para implantes; Remoção óssea controlada.",
        keywords: ["indicacoes", "aplicacoes", "broca", "cortante", "oval", "egg"],
        suggested: true,
      },
    ],
  }),

  "broca-cortante-pera": knowledge({
    slug: "broca-cortante-pera",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca em formato de pêra para remoção de tecido osteocartilaginoso com mínima vibração e geração de espículas.",
      ] },
      { title: "Indicações", items: [
        "Osteoplastia",
        "Preparo de implantes",
        "Remoção óssea",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 4,0 mm e 5,0 mm",
        "Comprimento total: 45,0 / 55,0 / 70,0 mm",
        "Material: Aço inoxidável",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-cortante-pera-resumo",
        question: "O que é o Broca Cortante Pêra?",
        answer: "Broca em formato de pêra para remoção de tecido osteocartilaginoso com mínima vibração e geração de espículas.",
        keywords: ["broca", "cortante", "p", "ra", "broca cortante pera", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-cortante-pera-especificacoes",
        question: "Quais são as especificações técnicas do Broca Cortante Pêra?",
        answer: "As especificações informadas no material são: Diâmetros 4,0 mm e 5,0 mm; Comprimento total 45,0 / 55,0 / 70,0 mm; Material Aço inoxidável; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "cortante", "p", "ra"],
        suggested: true,
      },
      {
        id: "broca-cortante-pera-indicacoes",
        question: "Para que o Broca Cortante Pêra é indicado?",
        answer: "O material indica: Osteoplastia; Preparo de implantes; Remoção óssea.",
        keywords: ["indicacoes", "aplicacoes", "broca", "cortante", "p", "ra"],
        suggested: true,
      },
    ],
  }),

  "broca-cortante-esferica-carbide": knowledge({
    slug: "broca-cortante-esferica-carbide",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca esférica de carboneto de tungstênio para cortes precisos e duráveis em desbaste agressivo de ossos e cartilagens.",
      ] },
      { title: "Indicações", items: [
        "Desbaste ósseo",
        "Neurocirurgia",
        "Coluna",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 0,8 mm a 5,0 mm",
        "Material: Carboneto de tungstênio",
        "Esterilização: Óxido de etileno",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-cortante-esferica-carbide-resumo",
        question: "O que é o Broca Cortante Esférica (Carbide)?",
        answer: "Broca esférica de carboneto de tungstênio para cortes precisos e duráveis em desbaste agressivo de ossos e cartilagens.",
        keywords: ["broca", "cortante", "esf", "rica", "carbide", "broca cortante esferica carbide", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-cortante-esferica-carbide-especificacoes",
        question: "Quais são as especificações técnicas do Broca Cortante Esférica (Carbide)?",
        answer: "As especificações informadas no material são: Diâmetros 0,8 mm a 5,0 mm; Material Carboneto de tungstênio; Esterilização Óxido de etileno; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "cortante", "esf", "rica"],
        suggested: true,
      },
      {
        id: "broca-cortante-esferica-carbide-indicacoes",
        question: "Para que o Broca Cortante Esférica (Carbide) é indicado?",
        answer: "O material indica: Desbaste ósseo; Neurocirurgia; Coluna.",
        keywords: ["indicacoes", "aplicacoes", "broca", "cortante", "esf", "rica"],
        suggested: true,
      },
    ],
  }),

  "broca-corte-lateral-tronco-conica-carbide": knowledge({
    slug: "broca-corte-lateral-tronco-conica-carbide",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca tronco cônica de carboneto de tungstênio para perfurações, cortes precisos e osteotomias delicadas.",
      ] },
      { title: "Indicações", items: [
        "Osteotomias delicadas",
        "Perfuração óssea",
        "Cirurgia maxilofacial",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 1,0 mm a 2,1 mm",
        "Comprimento de corte: 4,6 / 5,1 / 7,6 mm",
        "Material: Carboneto de tungstênio",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-corte-lateral-tronco-conica-carbide-resumo",
        question: "O que é o Broca Corte Lateral Tronco Cônica (Carbide)?",
        answer: "Broca tronco cônica de carboneto de tungstênio para perfurações, cortes precisos e osteotomias delicadas.",
        keywords: ["broca", "corte", "lateral", "tronco", "c", "nica", "broca corte lateral tronco conica carbide", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-corte-lateral-tronco-conica-carbide-especificacoes",
        question: "Quais são as especificações técnicas do Broca Corte Lateral Tronco Cônica (Carbide)?",
        answer: "As especificações informadas no material são: Diâmetros 1,0 mm a 2,1 mm; Comprimento de corte 4,6 / 5,1 / 7,6 mm; Material Carboneto de tungstênio; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "corte", "lateral", "tronco"],
        suggested: true,
      },
      {
        id: "broca-corte-lateral-tronco-conica-carbide-indicacoes",
        question: "Para que o Broca Corte Lateral Tronco Cônica (Carbide) é indicado?",
        answer: "O material indica: Osteotomias delicadas; Perfuração óssea; Cirurgia maxilofacial.",
        keywords: ["indicacoes", "aplicacoes", "broca", "corte", "lateral", "tronco"],
        suggested: true,
      },
    ],
  }),

  "broca-corte-lateral-lindemann-carbide": knowledge({
    slug: "broca-corte-lateral-lindemann-carbide",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Broca Lindemann de carboneto de tungstênio para osteotomias e corte de tecido cartilaginoso em locais de acesso restrito.",
      ] },
      { title: "Indicações", items: [
        "Osteotomia",
        "Corte de cartilagem",
        "Acessos restritos",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 1,6 mm e 1,9 mm",
        "Comprimento de corte: 9,0 / 15,2 mm",
        "Material: Carboneto de tungstênio",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "broca-corte-lateral-lindemann-carbide-resumo",
        question: "O que é o Broca Corte Lateral Lindemann (Carbide)?",
        answer: "Broca Lindemann de carboneto de tungstênio para osteotomias e corte de tecido cartilaginoso em locais de acesso restrito.",
        keywords: ["broca", "corte", "lateral", "lindemann", "carbide", "broca corte lateral lindemann carbide", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "broca-corte-lateral-lindemann-carbide-especificacoes",
        question: "Quais são as especificações técnicas do Broca Corte Lateral Lindemann (Carbide)?",
        answer: "As especificações informadas no material são: Diâmetros 1,6 mm e 1,9 mm; Comprimento de corte 9,0 / 15,2 mm; Material Carboneto de tungstênio; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "broca", "corte", "lateral", "lindemann"],
        suggested: true,
      },
      {
        id: "broca-corte-lateral-lindemann-carbide-indicacoes",
        question: "Para que o Broca Corte Lateral Lindemann (Carbide) é indicado?",
        answer: "O material indica: Osteotomia; Corte de cartilagem; Acessos restritos.",
        keywords: ["indicacoes", "aplicacoes", "broca", "corte", "lateral", "lindemann"],
        suggested: true,
      },
    ],
  }),

  "micro-lamina-reciprocante": knowledge({
    slug: "micro-lamina-reciprocante",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Micro lâmina reciprocante para osteotomias com alta precisão em cirurgia bucomaxilofacial e pequenos fragmentos.",
      ] },
      { title: "Indicações", items: [
        "Cirurgia bucomaxilofacial",
        "Pequenos fragmentos",
        "Osteotomia",
      ] },
      { title: "Especificações", items: [
        "Modelos: BLR-01 e BLR-02",
        "Espessura da lâmina: 0,3 mm e 0,4 mm",
        "Comprimento de haste: 29,5 a 60,0 mm",
        "Material: Aço inoxidável",
      ] },
    ],
    entries: [
      {
        id: "micro-lamina-reciprocante-resumo",
        question: "O que é o Micro Lâmina Reciprocante?",
        answer: "Micro lâmina reciprocante para osteotomias com alta precisão em cirurgia bucomaxilofacial e pequenos fragmentos.",
        keywords: ["micro", "l", "mina", "reciprocante", "micro lamina reciprocante", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "micro-lamina-reciprocante-especificacoes",
        question: "Quais são as especificações técnicas do Micro Lâmina Reciprocante?",
        answer: "As especificações informadas no material são: Modelos BLR-01 e BLR-02; Espessura da lâmina 0,3 mm e 0,4 mm; Comprimento de haste 29,5 a 60,0 mm; Material Aço inoxidável.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "micro", "l", "mina", "reciprocante"],
        suggested: true,
      },
      {
        id: "micro-lamina-reciprocante-indicacoes",
        question: "Para que o Micro Lâmina Reciprocante é indicado?",
        answer: "O material indica: Cirurgia bucomaxilofacial; Pequenos fragmentos; Osteotomia.",
        keywords: ["indicacoes", "aplicacoes", "micro", "l", "mina", "reciprocante"],
        suggested: true,
      },
    ],
  }),

  "micro-raspa-reciprocante": knowledge({
    slug: "micro-raspa-reciprocante",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Micro raspa reciprocante para remoção precisa de tecido ósseo em osteotomias, enxertos e cirurgias ortognáticas.",
      ] },
      { title: "Indicações", items: [
        "Osteotomia",
        "Remoção de enxertos",
        "Cirurgia ortognática",
      ] },
      { title: "Especificações", items: [
        "Comprimento: 73,20 mm",
        "Comprimento de corte: 11,0 / 14,0 mm",
        "Largura de corte: 5,0 / 7,0 mm",
        "Material: Aço inoxidável",
      ] },
    ],
    entries: [
      {
        id: "micro-raspa-reciprocante-resumo",
        question: "O que é o Micro Raspa Reciprocante?",
        answer: "Micro raspa reciprocante para remoção precisa de tecido ósseo em osteotomias, enxertos e cirurgias ortognáticas.",
        keywords: ["micro", "raspa", "reciprocante", "micro raspa reciprocante", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "micro-raspa-reciprocante-especificacoes",
        question: "Quais são as especificações técnicas do Micro Raspa Reciprocante?",
        answer: "As especificações informadas no material são: Comprimento 73,20 mm; Comprimento de corte 11,0 / 14,0 mm; Largura de corte 5,0 / 7,0 mm; Material Aço inoxidável.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "micro", "raspa", "reciprocante", "micro raspa reciprocante"],
        suggested: true,
      },
      {
        id: "micro-raspa-reciprocante-indicacoes",
        question: "Para que o Micro Raspa Reciprocante é indicado?",
        answer: "O material indica: Osteotomia; Remoção de enxertos; Cirurgia ortognática.",
        keywords: ["indicacoes", "aplicacoes", "micro", "raspa", "reciprocante", "micro raspa reciprocante"],
        suggested: true,
      },
    ],
  }),

  "fresa-percutanea": knowledge({
    slug: "fresa-percutanea",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Fresa para procedimentos minimamente invasivos em pequenos fragmentos: perfurações, cortes, desbaste, acabamento e raspagem óssea.",
      ] },
      { title: "Indicações", items: [
        "Osteotomia percutânea",
        "Pequenos fragmentos",
        "Raspagem óssea",
      ] },
      { title: "Especificações", items: [
        "Modelos: Retas lineares e helicoidais; cônicas de raspagem",
        "Dimensões: 2,0 a 5,0 mm",
        "Material: Aço inoxidável",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "fresa-percutanea-resumo",
        question: "O que é o Fresa Osteotomia Percutânea?",
        answer: "Fresa para procedimentos minimamente invasivos em pequenos fragmentos: perfurações, cortes, desbaste, acabamento e raspagem óssea.",
        keywords: ["fresa", "osteotomia", "percut", "nea", "fresa percutanea", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "fresa-percutanea-especificacoes",
        question: "Quais são as especificações técnicas do Fresa Osteotomia Percutânea?",
        answer: "As especificações informadas no material são: Modelos Retas lineares e helicoidais; cônicas de raspagem; Dimensões 2,0 a 5,0 mm; Material Aço inoxidável; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "fresa", "osteotomia", "percut", "nea"],
        suggested: true,
      },
      {
        id: "fresa-percutanea-indicacoes",
        question: "Para que o Fresa Osteotomia Percutânea é indicado?",
        answer: "O material indica: Osteotomia percutânea; Pequenos fragmentos; Raspagem óssea.",
        keywords: ["indicacoes", "aplicacoes", "fresa", "osteotomia", "percut", "nea"],
        suggested: true,
      },
    ],
  }),

  "fastfit-anchor": knowledge({
    slug: "fastfit-anchor",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Âncora de sutura para reinserção de tecidos moles ao osso, com fios UHMWPE e reduzida remoção óssea.",
      ] },
      { title: "Indicações", items: [
        "Reparo de tecidos moles",
        "Artroscopia",
        "Estabilização ao osso",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 1,5 / 1,6 / 2,0 / 2,5 mm",
        "Sutura: UHMWPE, fios ou fitas",
        "Modelos: Adjustable, Mini e padrão",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "fastfit-anchor-resumo",
        question: "O que é o FastFit® Anchor?",
        answer: "Âncora de sutura para reinserção de tecidos moles ao osso, com fios UHMWPE e reduzida remoção óssea.",
        keywords: ["fastfit", "anchor", "fastfit anchor", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "fastfit-anchor-especificacoes",
        question: "Quais são as especificações técnicas do FastFit® Anchor?",
        answer: "As especificações informadas no material são: Diâmetros 1,5 / 1,6 / 2,0 / 2,5 mm; Sutura UHMWPE, fios ou fitas; Modelos Adjustable, Mini e padrão; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "fastfit", "anchor", "fastfit anchor"],
        suggested: true,
      },
      {
        id: "fastfit-anchor-indicacoes",
        question: "Para que o FastFit® Anchor é indicado?",
        answer: "O material indica: Reparo de tecidos moles; Artroscopia; Estabilização ao osso.",
        keywords: ["indicacoes", "aplicacoes", "fastfit", "anchor", "fastfit anchor"],
        suggested: true,
      },
    ],
  }),

  "fastfit-suspensao": knowledge({
    slug: "fastfit-suspensao",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Implante de fixação por suspensão com âncora flexível, placa cortical e sutura ajustável para estabilização entre estruturas ósseas.",
      ] },
      { title: "Indicações", items: [
        "Reaproximação óssea",
        "Estabilização",
        "Cirurgia artroscópica",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 1,5 mm e 2,5 mm",
        "Placa cortical: STD e DMB",
        "Sutura: UHMWPE",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "fastfit-suspensao-resumo",
        question: "O que é o FastFit® — Fixação por Suspensão?",
        answer: "Implante de fixação por suspensão com âncora flexível, placa cortical e sutura ajustável para estabilização entre estruturas ósseas.",
        keywords: ["fastfit", "fixa", "o", "por", "suspens", "fastfit suspensao", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "fastfit-suspensao-especificacoes",
        question: "Quais são as especificações técnicas do FastFit® — Fixação por Suspensão?",
        answer: "As especificações informadas no material são: Diâmetros 1,5 mm e 2,5 mm; Placa cortical STD e DMB; Sutura UHMWPE; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "fastfit", "fixa", "o", "por"],
        suggested: true,
      },
      {
        id: "fastfit-suspensao-indicacoes",
        question: "Para que o FastFit® — Fixação por Suspensão é indicado?",
        answer: "O material indica: Reaproximação óssea; Estabilização; Cirurgia artroscópica.",
        keywords: ["indicacoes", "aplicacoes", "fastfit", "fixa", "o", "por"],
        suggested: true,
      },
    ],
  }),

  "fastfit-knotless": knowledge({
    slug: "fastfit-knotless",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Âncoras knotless de fixação por suspensão para reinserção de tecidos moles ao osso, estabilização, reparo e reconstrução.",
      ] },
      { title: "Indicações", items: [
        "Reinserção de tecidos moles",
        "Reparo e reconstrução",
        "Tendão de Aquiles",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 2,9 / 3,5 / 4,5 mm",
        "Técnica: Knotless (sem nós)",
        "Sutura: UHMWPE",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "fastfit-knotless-resumo",
        question: "O que é o FastFit® Knotless?",
        answer: "Âncoras knotless de fixação por suspensão para reinserção de tecidos moles ao osso, estabilização, reparo e reconstrução.",
        keywords: ["fastfit", "knotless", "fastfit knotless", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "fastfit-knotless-especificacoes",
        question: "Quais são as especificações técnicas do FastFit® Knotless?",
        answer: "As especificações informadas no material são: Diâmetros 2,9 / 3,5 / 4,5 mm; Técnica Knotless (sem nós); Sutura UHMWPE; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "fastfit", "knotless", "fastfit knotless"],
        suggested: true,
      },
      {
        id: "fastfit-knotless-indicacoes",
        question: "Para que o FastFit® Knotless é indicado?",
        answer: "O material indica: Reinserção de tecidos moles; Reparo e reconstrução; Tendão de Aquiles.",
        keywords: ["indicacoes", "aplicacoes", "fastfit", "knotless", "fastfit knotless"],
        suggested: true,
      },
    ],
  }),

  "suturas-fastfit": knowledge({
    slug: "suturas-fastfit",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Fios e fitas de polietileno de ultra-alto peso molecular (UHMWPE) para utilizações combinadas em reparos cirúrgicos.",
      ] },
      { title: "Indicações", items: [
        "Reparo do manguito rotador",
        "Reparo de LCA",
        "Suturas de alta resistência",
      ] },
      { title: "Especificações", items: [
        "Material: UHMWPE (fios e fitas)",
        "Modelos: 1 e 2 agulhas",
        "Cores: Combinações para uso simultâneo",
        "Apresentação: Estéril",
      ] },
    ],
    entries: [
      {
        id: "suturas-fastfit-resumo",
        question: "O que é o Suturas FastFit®?",
        answer: "Fios e fitas de polietileno de ultra-alto peso molecular (UHMWPE) para utilizações combinadas em reparos cirúrgicos.",
        keywords: ["suturas", "fastfit", "suturas fastfit", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "suturas-fastfit-especificacoes",
        question: "Quais são as especificações técnicas do Suturas FastFit®?",
        answer: "As especificações informadas no material são: Material UHMWPE (fios e fitas); Modelos 1 e 2 agulhas; Cores Combinações para uso simultâneo; Apresentação Estéril.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "suturas", "fastfit", "suturas fastfit"],
        suggested: true,
      },
      {
        id: "suturas-fastfit-indicacoes",
        question: "Para que o Suturas FastFit® é indicado?",
        answer: "O material indica: Reparo do manguito rotador; Reparo de LCA; Suturas de alta resistência.",
        keywords: ["indicacoes", "aplicacoes", "suturas", "fastfit", "suturas fastfit"],
        suggested: true,
      },
    ],
  }),

  "canula-artroscopia": knowledge({
    slug: "canula-artroscopia",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Cânula rosqueada com obturador para criação e manutenção de vias de acesso em procedimentos artroscópicos.",
      ] },
      { title: "Indicações", items: [
        "Artroscopia",
        "Acesso articular",
        "Inserção de instrumentais",
      ] },
      { title: "Especificações", items: [
        "Modelos: 8,5 x 70/90/110 mm e 6,5 x 70 mm",
        "Vedação: Tripla membrana",
        "Válvula: Controle de fluxo",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "canula-artroscopia-resumo",
        question: "O que é o Cânula para Artroscopia?",
        answer: "Cânula rosqueada com obturador para criação e manutenção de vias de acesso em procedimentos artroscópicos.",
        keywords: ["c", "nula", "para", "artroscopia", "canula artroscopia", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "canula-artroscopia-especificacoes",
        question: "Quais são as especificações técnicas do Cânula para Artroscopia?",
        answer: "As especificações informadas no material são: Modelos 8,5 x 70/90/110 mm e 6,5 x 70 mm; Vedação Tripla membrana; Válvula Controle de fluxo; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "c", "nula", "para", "artroscopia"],
        suggested: true,
      },
      {
        id: "canula-artroscopia-indicacoes",
        question: "Para que o Cânula para Artroscopia é indicado?",
        answer: "O material indica: Artroscopia; Acesso articular; Inserção de instrumentais.",
        keywords: ["indicacoes", "aplicacoes", "c", "nula", "para", "artroscopia"],
        suggested: true,
      },
    ],
  }),

  "gancho-compressao-sutura": knowledge({
    slug: "gancho-compressao-sutura",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Dispositivo descartável para manipulação da sutura através do tecido mole em procedimentos artroscópicos.",
      ] },
      { title: "Indicações", items: [
        "Manipulação de sutura",
        "Artroscopia",
        "Reparo de tecidos moles",
      ] },
      { title: "Especificações", items: [
        "Modelos: SCP, EXS, STS, SCM, LIN, BIP, FP, FS, entre outros",
        "Códigos: 741960000 a 742660000",
        "Apresentação: Descartável",
      ] },
    ],
    entries: [
      {
        id: "gancho-compressao-sutura-resumo",
        question: "O que é o Gancho de Compressão para Sutura?",
        answer: "Dispositivo descartável para manipulação da sutura através do tecido mole em procedimentos artroscópicos.",
        keywords: ["gancho", "de", "compress", "o", "para", "sutura", "gancho compressao sutura", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "gancho-compressao-sutura-especificacoes",
        question: "Quais são as especificações técnicas do Gancho de Compressão para Sutura?",
        answer: "As especificações informadas no material são: Modelos SCP, EXS, STS, SCM, LIN, BIP, FP, FS, entre outros; Códigos 741960000 a 742660000; Apresentação Descartável.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "gancho", "de", "compress", "o"],
        suggested: true,
      },
      {
        id: "gancho-compressao-sutura-indicacoes",
        question: "Para que o Gancho de Compressão para Sutura é indicado?",
        answer: "O material indica: Manipulação de sutura; Artroscopia; Reparo de tecidos moles.",
        keywords: ["indicacoes", "aplicacoes", "gancho", "de", "compress", "o"],
        suggested: true,
      },
    ],
  }),

  "fitpass": knowledge({
    slug: "fitpass",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Instrumental para passagem precisa da sutura no reparo do manguito rotador, com fácil captura e recuperação da sutura.",
      ] },
      { title: "Indicações", items: [
        "Reparo do manguito rotador",
        "Passagem de sutura",
        "Artroscopia",
      ] },
      { title: "Especificações", items: [
        "Ponta: Suture Passer de 4,8 mm",
        "Comprimento: 170 mm",
        "Compatibilidade: Cânulas de 7,5 mm ou maiores",
        "Código: 742464100",
      ] },
    ],
    entries: [
      {
        id: "fitpass-resumo",
        question: "O que é o Passador de Sutura FitPass?",
        answer: "Instrumental para passagem precisa da sutura no reparo do manguito rotador, com fácil captura e recuperação da sutura.",
        keywords: ["passador", "de", "sutura", "fitpass", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "fitpass-especificacoes",
        question: "Quais são as especificações técnicas do Passador de Sutura FitPass?",
        answer: "As especificações informadas no material são: Ponta Suture Passer de 4,8 mm; Comprimento 170 mm; Compatibilidade Cânulas de 7,5 mm ou maiores; Código 742464100.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "passador", "de", "sutura", "fitpass"],
        suggested: true,
      },
      {
        id: "fitpass-indicacoes",
        question: "Para que o Passador de Sutura FitPass é indicado?",
        answer: "O material indica: Reparo do manguito rotador; Passagem de sutura; Artroscopia.",
        keywords: ["indicacoes", "aplicacoes", "passador", "de", "sutura", "fitpass"],
        suggested: true,
      },
    ],
  }),

  "tcasys": knowledge({
    slug: "tcasys",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Kit descartável para transplante autólogo osteocondral (mosaicoplastia) sem necessidade de instrumentais permanentes.",
      ] },
      { title: "Indicações", items: [
        "Mosaicoplastia",
        "Lesões condrais e osteocondrais",
        "Transplante autólogo osteocondral",
      ] },
      { title: "Especificações", items: [
        "Diâmetros: 4, 6, 8 e 10 mm",
        "Componentes: Tubos doador/receptor, êmbolo, alinhador, tamponador",
        "Apresentação: Kit descartável",
      ] },
    ],
    entries: [
      {
        id: "tcasys-resumo",
        question: "O que é o TCASys® — Mosaicoplastia?",
        answer: "Kit descartável para transplante autólogo osteocondral (mosaicoplastia) sem necessidade de instrumentais permanentes.",
        keywords: ["tcasys", "mosaicoplastia", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "tcasys-especificacoes",
        question: "Quais são as especificações técnicas do TCASys® — Mosaicoplastia?",
        answer: "As especificações informadas no material são: Diâmetros 4, 6, 8 e 10 mm; Componentes Tubos doador/receptor, êmbolo, alinhador, tamponador; Apresentação Kit descartável.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "tcasys", "mosaicoplastia"],
        suggested: true,
      },
      {
        id: "tcasys-indicacoes",
        question: "Para que o TCASys® — Mosaicoplastia é indicado?",
        answer: "O material indica: Mosaicoplastia; Lesões condrais e osteocondrais; Transplante autólogo osteocondral.",
        keywords: ["indicacoes", "aplicacoes", "tcasys", "mosaicoplastia"],
        suggested: true,
      },
    ],
  }),

  "microft": knowledge({
    slug: "microft",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Dispositivo descartável para nanofratura artroscópica com perfuração controlada por stop (1 mm de diâmetro e 9 mm de profundidade).",
      ] },
      { title: "Indicações", items: [
        "Nanofratura",
        "Lesões de cartilagem",
        "Estimulação da medula óssea",
      ] },
      { title: "Especificações", items: [
        "Versões: 0° e 30°",
        "Perfuração: 1 mm x 9 mm (com stop)",
        "Códigos: 742580100 e 742580200",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "microft-resumo",
        question: "O que é o MicroFT® — Nanofratura?",
        answer: "Dispositivo descartável para nanofratura artroscópica com perfuração controlada por stop (1 mm de diâmetro e 9 mm de profundidade).",
        keywords: ["microft", "nanofratura", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "microft-especificacoes",
        question: "Quais são as especificações técnicas do MicroFT® — Nanofratura?",
        answer: "As especificações informadas no material são: Versões 0° e 30°; Perfuração 1 mm x 9 mm (com stop); Códigos 742580100 e 742580200; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "microft", "nanofratura"],
        suggested: true,
      },
      {
        id: "microft-indicacoes",
        question: "Para que o MicroFT® — Nanofratura é indicado?",
        answer: "O material indica: Nanofratura; Lesões de cartilagem; Estimulação da medula óssea.",
        keywords: ["indicacoes", "aplicacoes", "microft", "nanofratura"],
        suggested: true,
      },
    ],
  }),

  "fastfit-button": knowledge({
    slug: "fastfit-button",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Implante para reconstrução ligamentar com fixação cortical, laço de sutura ajustável e tamanho ajustável.",
      ] },
      { title: "Indicações", items: [
        "Reconstrução de LCA/LCP",
        "Reinserção de tecidos moles",
        "Fixação cortical",
      ] },
      { title: "Especificações", items: [
        "Modelos: SRT e STD",
        "Placa cortical: Liga de titânio F136",
        "Sutura: UHMWPE e poliéster",
        "Códigos: 500120005 e 500120010",
      ] },
    ],
    entries: [
      {
        id: "fastfit-button-resumo",
        question: "O que é o FastFit® Button?",
        answer: "Implante para reconstrução ligamentar com fixação cortical, laço de sutura ajustável e tamanho ajustável.",
        keywords: ["fastfit", "button", "fastfit button", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "fastfit-button-especificacoes",
        question: "Quais são as especificações técnicas do FastFit® Button?",
        answer: "As especificações informadas no material são: Modelos SRT e STD; Placa cortical Liga de titânio F136; Sutura UHMWPE e poliéster; Códigos 500120005 e 500120010.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "fastfit", "button", "fastfit button"],
        suggested: true,
      },
      {
        id: "fastfit-button-indicacoes",
        question: "Para que o FastFit® Button é indicado?",
        answer: "O material indica: Reconstrução de LCA/LCP; Reinserção de tecidos moles; Fixação cortical.",
        keywords: ["indicacoes", "aplicacoes", "fastfit", "button", "fastfit button"],
        suggested: true,
      },
    ],
  }),

  "ponteira-flush": knowledge({
    slug: "ponteira-flush",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Ponteira monopolar com irrigação e sucção integradas para ablação, coagulação, corte e cauterização de tecidos.",
      ] },
      { title: "Indicações", items: [
        "Artroscopia",
        "Ablação e coagulação",
        "Corte e dissecção",
      ] },
      { title: "Especificações", items: [
        "Modelos: Flush Cut Reto, 45°, Curva 45°, Split e Probe",
        "Comprimentos: 45 a 188 mm",
        "Mangueira: 3 metros",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "ponteira-flush-resumo",
        question: "O que é o Ponteira Flush?",
        answer: "Ponteira monopolar com irrigação e sucção integradas para ablação, coagulação, corte e cauterização de tecidos.",
        keywords: ["ponteira", "flush", "ponteira flush", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "ponteira-flush-especificacoes",
        question: "Quais são as especificações técnicas do Ponteira Flush?",
        answer: "As especificações informadas no material são: Modelos Flush Cut Reto, 45°, Curva 45°, Split e Probe; Comprimentos 45 a 188 mm; Mangueira 3 metros; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "ponteira", "flush", "ponteira flush"],
        suggested: true,
      },
      {
        id: "ponteira-flush-indicacoes",
        question: "Para que o Ponteira Flush é indicado?",
        answer: "O material indica: Artroscopia; Ablação e coagulação; Corte e dissecção.",
        keywords: ["indicacoes", "aplicacoes", "ponteira", "flush", "ponteira flush"],
        suggested: true,
      },
    ],
  }),

  "canula-microdebridacao": knowledge({
    slug: "canula-microdebridacao",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Cânulas e lâminas para microdebridação utilizadas com shaver em cirurgias minimamente invasivas.",
      ] },
      { title: "Indicações", items: [
        "Microdebridação",
        "Artroscopia",
        "Cirurgia minimamente invasiva",
      ] },
      { title: "Especificações", items: [
        "Uso: Com equipamento shaver",
        "Material: Aço inoxidável",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "canula-microdebridacao-resumo",
        question: "O que é o Cânula de Microdebridação?",
        answer: "Cânulas e lâminas para microdebridação utilizadas com shaver em cirurgias minimamente invasivas.",
        keywords: ["c", "nula", "de", "microdebrida", "o", "canula microdebridacao", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "canula-microdebridacao-especificacoes",
        question: "Quais são as especificações técnicas do Cânula de Microdebridação?",
        answer: "As especificações informadas no material são: Uso Com equipamento shaver; Material Aço inoxidável; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "c", "nula", "de", "microdebrida"],
        suggested: true,
      },
      {
        id: "canula-microdebridacao-indicacoes",
        question: "Para que o Cânula de Microdebridação é indicado?",
        answer: "O material indica: Microdebridação; Artroscopia; Cirurgia minimamente invasiva.",
        keywords: ["indicacoes", "aplicacoes", "c", "nula", "de", "microdebrida"],
        suggested: true,
      },
    ],
  }),

  "fresas-percutaneas": knowledge({
    slug: "fresas-percutaneas",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Fresas para osteotomia percutânea em pequenos fragmentos, com cortes lineares e helicoidais.",
      ] },
      { title: "Indicações", items: [
        "Osteotomia percutânea",
        "Pequenos fragmentos",
        "Raspagem óssea",
      ] },
      { title: "Especificações", items: [
        "Cortes: Lineares e helicoidais",
        "Material: Aço inoxidável",
        "Apresentação: Uso único",
      ] },
    ],
    entries: [
      {
        id: "fresas-percutaneas-resumo",
        question: "O que é o Fresas Percutâneas?",
        answer: "Fresas para osteotomia percutânea em pequenos fragmentos, com cortes lineares e helicoidais.",
        keywords: ["fresas", "percut", "neas", "fresas percutaneas", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "fresas-percutaneas-especificacoes",
        question: "Quais são as especificações técnicas do Fresas Percutâneas?",
        answer: "As especificações informadas no material são: Cortes Lineares e helicoidais; Material Aço inoxidável; Apresentação Uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "fresas", "percut", "neas", "fresas percutaneas"],
        suggested: true,
      },
      {
        id: "fresas-percutaneas-indicacoes",
        question: "Para que o Fresas Percutâneas é indicado?",
        answer: "O material indica: Osteotomia percutânea; Pequenos fragmentos; Raspagem óssea.",
        keywords: ["indicacoes", "aplicacoes", "fresas", "percut", "neas", "fresas percutaneas"],
        suggested: true,
      },
    ],
  }),

  "quickclean": knowledge({
    slug: "quickclean",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Dispositivo descartável de aspiração auto-limpante com sonda interna que remove resíduos e permite a continuidade do procedimento.",
      ] },
      { title: "Indicações", items: [
        "Aspiração cirúrgica",
        "Irrigação e limpeza",
        "Cirurgia geral",
      ] },
      { title: "Especificações", items: [
        "Sistema: Auto-limpante com sonda interna",
        "Apresentação: Uso único",
        "Esterilização: Óxido de etileno",
      ] },
    ],
    entries: [
      {
        id: "quickclean-resumo",
        question: "O que é o QuickClean® — Aspiração Auto-limpante?",
        answer: "Dispositivo descartável de aspiração auto-limpante com sonda interna que remove resíduos e permite a continuidade do procedimento.",
        keywords: ["quickclean", "aspira", "o", "auto", "limpante", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "quickclean-especificacoes",
        question: "Quais são as especificações técnicas do QuickClean® — Aspiração Auto-limpante?",
        answer: "As especificações informadas no material são: Sistema Auto-limpante com sonda interna; Apresentação Uso único; Esterilização Óxido de etileno.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "quickclean", "aspira", "o", "auto"],
        suggested: true,
      },
      {
        id: "quickclean-indicacoes",
        question: "Para que o QuickClean® — Aspiração Auto-limpante é indicado?",
        answer: "O material indica: Aspiração cirúrgica; Irrigação e limpeza; Cirurgia geral.",
        keywords: ["indicacoes", "aplicacoes", "quickclean", "aspira", "o", "auto"],
        suggested: true,
      },
    ],
  }),

  "singjoint": knowledge({
    slug: "singjoint",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Gel de hialuronato de sódio em seringa pré-preenchida para viscossuplementação intra-articular na osteoartrite de joelho.",
      ] },
      { title: "Indicações", items: [
        "Osteoartrite do joelho",
        "Viscossuplementação",
        "Dor articular",
      ] },
      { title: "Especificações", items: [
        "Concentrações: 10, 12 e 20 mg/ml",
        "Volumes: 1,0 a 3,0 ml",
        "Origem: Biofermentação (não animal)",
        "Apresentação: Seringa pré-preenchida estéril",
      ] },
    ],
    entries: [
      {
        id: "singjoint-resumo",
        question: "O que é o SingJoint® — Ácido Hialurônico?",
        answer: "Gel de hialuronato de sódio em seringa pré-preenchida para viscossuplementação intra-articular na osteoartrite de joelho.",
        keywords: ["singjoint", "cido", "hialur", "nico", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "singjoint-especificacoes",
        question: "Quais são as especificações técnicas do SingJoint® — Ácido Hialurônico?",
        answer: "As especificações informadas no material são: Concentrações 10, 12 e 20 mg/ml; Volumes 1,0 a 3,0 ml; Origem Biofermentação (não animal); Apresentação Seringa pré-preenchida estéril.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "singjoint", "cido", "hialur", "nico"],
        suggested: true,
      },
      {
        id: "singjoint-indicacoes",
        question: "Para que o SingJoint® — Ácido Hialurônico é indicado?",
        answer: "O material indica: Osteoartrite do joelho; Viscossuplementação; Dor articular.",
        keywords: ["indicacoes", "aplicacoes", "singjoint", "cido", "hialur", "nico"],
        suggested: true,
      },
    ],
  }),

  "membrana-plenum-tissue": knowledge({
    slug: "membrana-plenum-tissue",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Membrana sintética reabsorvível em polidioxanona (PDO) para regeneração tecidual guiada em ortopedia e crânio.",
      ] },
      { title: "Indicações", items: [
        "Regeneração óssea guiada",
        "Proteção de enxertos",
        "Ortopedia e bucomaxilofacial",
      ] },
      { title: "Especificações", items: [
        "Material: Polidioxanona (PDO)",
        "Espessuras: 0,25 mm e 0,5 mm",
        "Modelos: Tissue Ortho e Tissue Cranium",
        "Apresentação: Estéril, uso único",
      ] },
    ],
    entries: [
      {
        id: "membrana-plenum-tissue-resumo",
        question: "O que é o Membrana Plenum® Tissue (PDO)?",
        answer: "Membrana sintética reabsorvível em polidioxanona (PDO) para regeneração tecidual guiada em ortopedia e crânio.",
        keywords: ["membrana", "plenum", "tissue", "pdo", "membrana plenum tissue", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "membrana-plenum-tissue-especificacoes",
        question: "Quais são as especificações técnicas do Membrana Plenum® Tissue (PDO)?",
        answer: "As especificações informadas no material são: Material Polidioxanona (PDO); Espessuras 0,25 mm e 0,5 mm; Modelos Tissue Ortho e Tissue Cranium; Apresentação Estéril, uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "membrana", "plenum", "tissue", "pdo"],
        suggested: true,
      },
      {
        id: "membrana-plenum-tissue-indicacoes",
        question: "Para que o Membrana Plenum® Tissue (PDO) é indicado?",
        answer: "O material indica: Regeneração óssea guiada; Proteção de enxertos; Ortopedia e bucomaxilofacial.",
        keywords: ["indicacoes", "aplicacoes", "membrana", "plenum", "tissue", "pdo"],
        suggested: true,
      },
    ],
  }),

  "enxerto-plenum-oss-3d": knowledge({
    slug: "enxerto-plenum-oss-3d",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Blocos, cilindros e cunhas ósseos sintéticos impressos em 3D para regeneração guiada e adaptação ao defeito.",
      ] },
      { title: "Indicações", items: [
        "Regeneração óssea guiada",
        "Defeitos ósseos complexos",
        "Ortopedia e bucomaxilofacial",
      ] },
      { title: "Especificações", items: [
        "Formatos: Bloco, cilindro e cunha",
        "Composição: Biocerâmica sintética porosa",
        "Personalização: Blocos customizados sob demanda",
        "Apresentação: Estéril",
      ] },
    ],
    entries: [
      {
        id: "enxerto-plenum-oss-3d-resumo",
        question: "O que é o Enxerto Ósseo Plenum® Oss 3Dß?",
        answer: "Blocos, cilindros e cunhas ósseos sintéticos impressos em 3D para regeneração guiada e adaptação ao defeito.",
        keywords: ["enxerto", "sseo", "plenum", "oss", "3d", "enxerto plenum oss 3d", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "enxerto-plenum-oss-3d-especificacoes",
        question: "Quais são as especificações técnicas do Enxerto Ósseo Plenum® Oss 3Dß?",
        answer: "As especificações informadas no material são: Formatos Bloco, cilindro e cunha; Composição Biocerâmica sintética porosa; Personalização Blocos customizados sob demanda; Apresentação Estéril.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "enxerto", "sseo", "plenum", "oss"],
        suggested: true,
      },
      {
        id: "enxerto-plenum-oss-3d-indicacoes",
        question: "Para que o Enxerto Ósseo Plenum® Oss 3Dß é indicado?",
        answer: "O material indica: Regeneração óssea guiada; Defeitos ósseos complexos; Ortopedia e bucomaxilofacial.",
        keywords: ["indicacoes", "aplicacoes", "enxerto", "sseo", "plenum", "oss"],
        suggested: true,
      },
    ],
  }),

  "enxerto-particulado-plenum": knowledge({
    slug: "enxerto-particulado-plenum",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Enxerto ósseo sintético particulado em biocerâmica bifásica (70% HA + 30% ß-TCP) para regeneração óssea.",
      ] },
      { title: "Indicações", items: [
        "Regeneração óssea",
        "Preenchimento de defeitos",
        "Ortopedia e bucomaxilofacial",
      ] },
      { title: "Especificações", items: [
        "Composição: 70% HA + 30% ß-TCP",
        "Granulometrias: 500-1000 µm e 1-4 mm",
        "Modelos: Bone Cranium e Bone Ortho",
        "Apresentação: Estéril",
      ] },
    ],
    entries: [
      {
        id: "enxerto-particulado-plenum-resumo",
        question: "O que é o Enxerto Particulado Plenum® Bone?",
        answer: "Enxerto ósseo sintético particulado em biocerâmica bifásica (70% HA + 30% ß-TCP) para regeneração óssea.",
        keywords: ["enxerto", "particulado", "plenum", "bone", "enxerto particulado plenum", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "enxerto-particulado-plenum-especificacoes",
        question: "Quais são as especificações técnicas do Enxerto Particulado Plenum® Bone?",
        answer: "As especificações informadas no material são: Composição 70% HA + 30% ß-TCP; Granulometrias 500-1000 µm e 1-4 mm; Modelos Bone Cranium e Bone Ortho; Apresentação Estéril.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "enxerto", "particulado", "plenum", "bone"],
        suggested: true,
      },
      {
        id: "enxerto-particulado-plenum-indicacoes",
        question: "Para que o Enxerto Particulado Plenum® Bone é indicado?",
        answer: "O material indica: Regeneração óssea; Preenchimento de defeitos; Ortopedia e bucomaxilofacial.",
        keywords: ["indicacoes", "aplicacoes", "enxerto", "particulado", "plenum", "bone"],
        suggested: true,
      },
    ],
  }),

  "reprobone": knowledge({
    slug: "reprobone",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Substituto ósseo sintético reabsorvível em grânulos e blocos (60% hidroxiapatita + 40% ß-tricálcio fosfato).",
      ] },
      { title: "Indicações", items: [
        "Defeitos de ossos longos e extremidades",
        "Fusão intersomática da coluna",
        "Preenchimento de defeitos ósseos",
      ] },
      { title: "Especificações", items: [
        "Composição: 60% HA + 40% ß-TCP",
        "Formatos: Grânulos, blocos, discos e cunhas",
        "Porosidade: Acima de 80%",
        "Apresentação: Estéril, uso único",
      ] },
    ],
    entries: [
      {
        id: "reprobone-resumo",
        question: "O que é o ReproBone® — Substituto Ósseo Sintético?",
        answer: "Substituto ósseo sintético reabsorvível em grânulos e blocos (60% hidroxiapatita + 40% ß-tricálcio fosfato).",
        keywords: ["reprobone", "substituto", "sseo", "sint", "tico", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "reprobone-especificacoes",
        question: "Quais são as especificações técnicas do ReproBone® — Substituto Ósseo Sintético?",
        answer: "As especificações informadas no material são: Composição 60% HA + 40% ß-TCP; Formatos Grânulos, blocos, discos e cunhas; Porosidade Acima de 80%; Apresentação Estéril, uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "reprobone", "substituto", "sseo", "sint"],
        suggested: true,
      },
      {
        id: "reprobone-indicacoes",
        question: "Para que o ReproBone® — Substituto Ósseo Sintético é indicado?",
        answer: "O material indica: Defeitos de ossos longos e extremidades; Fusão intersomática da coluna; Preenchimento de defeitos ósseos.",
        keywords: ["indicacoes", "aplicacoes", "reprobone", "substituto", "sseo", "sint"],
        suggested: true,
      },
    ],
  }),

  "reprobone-novo": knowledge({
    slug: "reprobone-novo",
    sourceNote: "Resumo baseado no material técnico do produto.",
    summary: [
      { title: "O que é", items: [
        "Enxerto ósseo sintético em pasta injetável, pronto para uso, para preenchimento de defeitos ósseos e cages de coluna.",
      ] },
      { title: "Indicações", items: [
        "Preenchimento de defeitos ósseos",
        "Preenchimento de cages de coluna",
        "Fusão espinhal",
      ] },
      { title: "Especificações", items: [
        "Apresentação: Pasta em aplicador, pronta para uso",
        "Composição: Hidroxiapatita e ß-tricálcio fosfato",
        "Aplicação: Direta no defeito",
        "Apresentação: Estéril, uso único",
      ] },
    ],
    entries: [
      {
        id: "reprobone-novo-resumo",
        question: "O que é o ReproBone® novo — Pasta Injetável?",
        answer: "Enxerto ósseo sintético em pasta injetável, pronto para uso, para preenchimento de defeitos ósseos e cages de coluna.",
        keywords: ["reprobone", "novo", "pasta", "injet", "vel", "reprobone novo", "o que e", "resumo"],
        suggested: true,
      },
      {
        id: "reprobone-novo-especificacoes",
        question: "Quais são as especificações técnicas do ReproBone® novo — Pasta Injetável?",
        answer: "As especificações informadas no material são: Apresentação Pasta em aplicador, pronta para uso; Composição Hidroxiapatita e ß-tricálcio fosfato; Aplicação Direta no defeito; Apresentação Estéril, uso único.",
        keywords: ["especificacoes", "medidas", "dimensoes", "material", "reprobone", "novo", "pasta", "injet"],
        suggested: true,
      },
      {
        id: "reprobone-novo-indicacoes",
        question: "Para que o ReproBone® novo — Pasta Injetável é indicado?",
        answer: "O material indica: Preenchimento de defeitos ósseos; Preenchimento de cages de coluna; Fusão espinhal.",
        keywords: ["indicacoes", "aplicacoes", "reprobone", "novo", "pasta", "injet"],
        suggested: true,
      },
    ],
  }),

};

export function getProductKnowledge(slug: string): ProductKnowledge | undefined {
  return productKnowledge[slug];
}
