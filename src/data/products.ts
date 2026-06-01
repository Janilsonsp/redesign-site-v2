// Product image imports
import easyusTesoura from "@/assets/products/easyus-tesoura.png";
import easyendoGrampeador from "@/assets/products/easyendo-grampeador.png";
import brocaRetrograda from "@/assets/products/broca-retrograda.png";
import canulaSilicone from "@/assets/products/canula-silicone-tracport.png";
import canulaRosqueada from "@/assets/products/canula-rosqueada-tracport.png";
import cimentosSubiton from "@/assets/products/cimentos-subiton.png";
import espacadoresSubiton from "@/assets/products/espacadores-subiton.png";
import easypassDuplaSutura from "@/assets/products/easypass-dupla-sutura.png";
import easypassJoelhoMenisco from "@/assets/products/easypass-joelho-menisco.png";
import aktibone from "@/assets/products/aktibone.png";
import nanogel from "@/assets/products/nanogel.png";
import betamix from "@/assets/products/betamix.png";

export interface Product {
  id: string;
  name: string;
  description: string;
  indication: string;
  category: "ortopedia" | "artroscopia" | "cirurgia-geral" | "regeneracao-ossea";
  images: string[];
}

export const products: Product[] = [
  // CIRURGIA GERAL / BARIÁTRICA
  {
    id: "easyus-tesoura",
    name: "easyUS™ Tesoura Multifunções",
    description:
      "Previne o superaquecimento e proporciona velocidade de transecção mais rápida. Tecnologia LMT que reduz danos térmicos, mantém temperatura controlada da lâmina e reduz adesão dos tecidos.",
    indication: "Cirurgias bariátricas, torácicas e colorretais",
    category: "cirurgia-geral",
    images: [easyusTesoura],
  },
  {
    id: "easyendo-grampeador",
    name: "easyEndo™ Grampeador Universal de Corte Linear",
    description:
      "Grampeador universal com mecanismo de preensão com uma mão. Design de segurança que facilita a liberação e garante segurança operacional. Tensão mínima nos tecidos-alvo e menor estresse nos tecidos circundantes.",
    indication: "Cirurgias gerais e bariátricas",
    category: "cirurgia-geral",
    images: [easyendoGrampeador],
  },

  // ARTROSCOPIA
  {
    id: "broca-retrograda",
    name: "Broca Retrógrada",
    description:
      "Permite ao cirurgião a realização de túneis transósseos na tíbia e no fêmur em procedimentos artroscópicos. Perfuração anatômica do túnel femoral sem necessidade de hiperflexão do joelho.",
    indication: "Reconstrução ligamentar LCA/LCP",
    category: "artroscopia",
    images: [brocaRetrograda],
  },
  {
    id: "canula-silicone-tracport",
    name: "Cânula de Silicone TracPort",
    description:
      "Design bilateral de baixo perfil que maximiza espaço de trabalho. Material flexível que evita traumas nos tecidos. Estrutura fechada com textura especial que reduz vazamento de fluidos.",
    indication: "Artroscopia de joelho e ombro",
    category: "artroscopia",
    images: [canulaSilicone],
  },
  {
    id: "canula-rosqueada-tracport",
    name: "Cânula Rosqueada TracPort",
    description:
      "Estrutura fechada que reduz vazamento de fluidos. Corpo transparente para fácil visualização. Design original da rosca com excelente retenção na articulação e ergonomia para fácil manuseio.",
    indication: "Acesso artroscópico",
    category: "artroscopia",
    images: [canulaRosqueada],
  },
  {
    id: "easypass-dupla-sutura",
    name: "Passador de Dupla-Sutura EasyPass",
    description:
      "Alta eficiência: passe duas suturas em uma única etapa. Design ergonômico para operação com uma mão. Agulha de nitinol para controle preciso. Mandíbula agarra tecidos com até 12mm. Compatível com cânulas de 5mm.",
    indication: "Procedimentos artroscópicos gerais",
    category: "artroscopia",
    images: [easypassDuplaSutura],
  },
  {
    id: "easypass-joelho-menisco",
    name: "Passador de Sutura para Joelho EasyPass",
    description:
      "Permite passar e capturar sutura em espaços reduzidos, em um único passo, através de um único portal. Compatível com fios de sutura 0# e 2-0#. Alta eficiência e versatilidade.",
    indication: "Sutura do corno posterior e raiz do menisco",
    category: "artroscopia",
    images: [easypassJoelhoMenisco],
  },

  // ORTOPEDIA
  {
    id: "cimentos-subiton",
    name: "Cimentos Ortopédicos Subiton",
    description:
      "Cimentos acrílicos para fixações ósseas com excelente resistência ao desgaste. Versão RO (alta viscosidade) para joelho e GUN (baixa viscosidade) para quadril. Disponíveis com antibiótico gentamicina.",
    indication: "Artroplastia de joelho e quadril",
    category: "ortopedia",
    images: [cimentosSubiton],
  },
  {
    id: "espacadores-subiton",
    name: "Espaçadores Subiton",
    description:
      "Substituem provisoriamente componentes protéticos infectados. Melhoram qualidade de vida durante cura da infecção e simplificam cirurgia de revisão. Liberação eficaz de antibiótico 'in loco'.",
    indication: "Revisão de artroplastia de joelho e quadril",
    category: "ortopedia",
    images: [espacadoresSubiton],
  },

  // REGENERAÇÃO ÓSSEA
  {
    id: "aktibone",
    name: "AktiBone™ Substituto Ósseo Bioativo",
    description:
      "Dispositivo sintético, bioativo e reabsorvível à base de vidro bioativo 45S5 destinado ao preenchimento de defeitos ósseos em adultos e crianças. Disponível em grânulos e putty injetável. Estimula a regeneração óssea a nível genético e apresenta efeito bactericida comprovado.",
    indication: "Cirurgia ortopédica, coluna, buco-maxilo facial, preenchimento de defeitos ósseos e cavidades tumorais",
    category: "regeneracao-ossea",
    images: [aktibone],
  },
  {
    id: "nanogel",
    name: "NANOGEL® Substituto Ósseo Injetável",
    description:
      "Material de substituição óssea em gel de nanohidroxiapatita, osteocondutor, projetado para preencher defeitos ósseos não intrínsecos à estabilidade óssea. Biocompatível, com regeneração rápida e completa eliminação em menos de 1 ano.",
    indication: "Preenchimento de defeitos ósseos, fusão de coluna vertebral, gaiola intercorporal e cistos ósseos",
    category: "regeneracao-ossea",
    images: [nanogel],
  },
  {
    id: "betamix",
    name: "Betamix® Gel Barreira de Adesão",
    description:
      "Gel transparente viscoso, estéril, biocompatível e reabsorvível com Ácido Hialurônico altamente reticulado, indicado para prevenir ou reduzir a formação de aderências pós-cirúrgicas. Aplicador de precisão, 100% absorvível em 2 semanas, não pirogênico e compatível com Ressonância Magnética.",
    indication: "Cirurgias de nervos periféricos, tendões e abdomino-pélvicas",
    category: "regeneracao-ossea",
    images: [betamix],
  },
];

export const categories = [
  {
    id: "ortopedia",
    name: "Ortopedia",
    icon: "Bone",
    color: "primary",
    description: "Cimentos e espaçadores ortopédicos de alta performance",
  },
  {
    id: "artroscopia",
    name: "Artroscopia",
    icon: "Target",
    color: "accent",
    description: "Instrumentos de precisão para procedimentos artroscópicos",
  },
  {
    id: "cirurgia-geral",
    name: "Cirurgia Geral / Bariátrica",
    icon: "Stethoscope",
    color: "trust",
    description: "Sistemas avançados para cirurgias gerais e bariátricas",
  },
  {
    id: "regeneracao-ossea",
    name: "Regeneração Óssea",
    icon: "Activity",
    color: "primary",
    description: "Biomateriais e géis para regeneração tecidual e óssea",
  },
];
