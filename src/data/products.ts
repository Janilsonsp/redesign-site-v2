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

export interface Product {
  id: string;
  name: string;
  description: string;
  indication: string;
  category: "ortopedia" | "artroscopia" | "cirurgia-geral";
  images: string[];
}

export const products: Product[] = [
  // CIRURGIA GERAL / BARIÁTRICA
  {
    id: "easyus-tesoura",
    name: "easyUS™ Tesoura Multifunções",
    description:
      "Sistema cirúrgico ultrassônico que previne o superaquecimento e proporciona uma velocidade de transecção mais rápida. Indicado para dissecção e hemostasia precisa, reduzindo sangramento e trauma tecidual.",
    indication: "Dissecção e hemostasia",
    category: "cirurgia-geral",
    images: [easyusTesoura],
  },
  {
    id: "easyendo-grampeador",
    name: "easyEndo™ Grampeador Universal de Corte Linear",
    description:
      "Grampeador universal de corte linear com unidades de carga para uso único. Sistema avançado para cirurgias gerais e bariátricas com alta precisão na formação do grampo.",
    indication: "Cirurgias gerais e bariátricas",
    category: "cirurgia-geral",
    images: [easyendoGrampeador],
  },

  // ARTROSCOPIA
  {
    id: "broca-retrograda",
    name: "Broca Retrógrada",
    description:
      "A broca retrógrada, em conjunto com os instrumentais, permite ao cirurgião a realização de túneis transósseos na tíbia e no fêmur em procedimentos cirúrgicos artroscópicos. A perfuração anatômica do túnel femoral é realizada facilmente, sem necessidade de hiperflexão do joelho.",
    indication: "Reconstrução ligamentar artroscópica",
    category: "artroscopia",
    images: [brocaRetrograda],
  },
  {
    id: "canula-silicone-tracport",
    name: "Cânula de Silicone TracPort",
    description:
      "Design bilateral de baixo perfil que maximiza o espaço de trabalho na artroscopia. Projetada com material flexível para evitar traumas nos tecidos. Estrutura fechada com textura especial que reduz significativamente o vazamento de fluidos.",
    indication: "Artroscopia de joelho e ombro",
    category: "artroscopia",
    images: [canulaSilicone],
  },
  {
    id: "canula-rosqueada-tracport",
    name: "Cânula Rosqueada TracPort",
    description:
      "Design de estrutura fechada que reduz significativamente o vazamento de fluidos. Material flexível que diminui lesões nos tecidos moles. Corpo transparente para fácil visualização. Design original da rosca oferece excelente retenção na articulação com ergonomia para facilitar o manuseio.",
    indication: "Acesso artroscópico",
    category: "artroscopia",
    images: [canulaRosqueada],
  },
  {
    id: "easypass-dupla-sutura",
    name: "Passador de Dupla-Sutura EasyPass",
    description:
      "Alta eficiência: passe duas suturas em uma única etapa. Design conciso e ergonômico permite operação com uma só mão. Agulha de nitinol projetada para manter a forma enquanto flexionada, para controle preciso. Design da mandíbula agarra tecidos com até 12 mm de espessura. Perfil discreto compatível com cânulas de 5 mm.",
    indication: "Procedimentos artroscópicos gerais",
    category: "artroscopia",
    images: [easypassDuplaSutura],
  },
  {
    id: "easypass-joelho-menisco",
    name: "Passador de Sutura para Joelho EasyPass",
    description:
      "Permite passar e capturar sutura facilmente em espaços reduzidos, em um único passo, através de um único portal. Compatível com fios de sutura 0# e 2-0#. Alta eficiência e versatilidade para procedimentos de sutura de menisco.",
    indication: "Sutura do corno posterior e raiz do menisco",
    category: "artroscopia",
    images: [easypassJoelhoMenisco],
  },

  // ORTOPEDIA
  {
    id: "cimentos-subiton",
    name: "Cimentos Ortopédicos Subiton",
    description:
      "Cimentos ortopédicos de alta performance indicados para procedimentos de artroplastia de joelho e quadril, oferecendo excelente fixação, resistência mecânica e segurança clínica. Disponíveis nas versões RO e G.",
    indication: "Artroplastia de joelho e quadril",
    category: "ortopedia",
    images: [cimentosSubiton],
  },
  {
    id: "espacadores-subiton",
    name: "Espaçadores Subiton",
    description:
      "Produzidos para substituir provisoriamente os componentes protéticos infectados e auxiliar no tratamento. Possuem vantagens relacionadas à qualidade de vida do paciente durante a cura da infecção e simplificação da cirurgia de revisão. Liberação eficaz do antibiótico 'in loco'.",
    indication: "Revisão de artroplastia (joelho e quadril)",
    category: "ortopedia",
    images: [espacadoresSubiton],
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
];
