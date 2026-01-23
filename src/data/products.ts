// Product image imports
import cimentoJoelho from "@/assets/products/cimento-joelho.jpg";
import cimentoQuadril from "@/assets/products/cimento-quadril.jpg";
import espacadorJoelho from "@/assets/products/espacador-joelho.jpg";
import espacadorQuadril from "@/assets/products/espacador-quadril.jpg";
import easypassMultifire from "@/assets/products/easypass-multifire.jpg";
import easypassJoelho from "@/assets/products/easypass-joelho.jpg";
import easypassFrog from "@/assets/products/easypass-frog.jpg";
import canulasTracport from "@/assets/products/canulas-tracport.jpg";
import brocaRetrograda from "@/assets/products/broca-retrograda.jpg";
import easyusUltrassonico from "@/assets/products/easyus-ultrassonico.jpg";
import easylcLinearCutter from "@/assets/products/easylc-linear-cutter.jpg";
import easycsGrampeador from "@/assets/products/easycs-grampeador-circular.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  indication: string;
  category: "ortopedia" | "artroscopia" | "cirurgia-geral";
  images: string[];
}

export const products: Product[] = [
  // ORTOPEDIA
  {
    id: "cimento-joelho",
    name: "Cimento Ortopédico Subiton – Joelho",
    description:
      "Cimento ortopédico indicado para procedimentos de artroplastia de joelho, oferecendo excelente fixação, resistência mecânica e segurança clínica.",
    indication: "Artroplastia de joelho",
    category: "ortopedia",
    images: [cimentoJoelho],
  },
  {
    id: "cimento-quadril",
    name: "Cimento Ortopédico Subiton – Quadril",
    description:
      "Indicado para artroplastia de quadril, proporcionando estabilidade, uniformidade na aplicação e alto desempenho cirúrgico.",
    indication: "Artroplastia de quadril",
    category: "ortopedia",
    images: [cimentoQuadril],
  },
  {
    id: "espacador-joelho",
    name: "Espaçador Subiton – Joelho",
    description:
      "Espaçador ortopédico utilizado em revisões de joelho, auxiliando no controle de infecções e manutenção do espaço articular.",
    indication: "Revisão de artroplastia de joelho",
    category: "ortopedia",
    images: [espacadorJoelho],
  },
  {
    id: "espacador-quadril",
    name: "Espaçador Subiton – Quadril",
    description:
      "Dispositivo temporário para cirurgias de revisão de quadril, promovendo estabilidade e liberação controlada de antibióticos.",
    indication: "Revisão de artroplastia de quadril",
    category: "ortopedia",
    images: [espacadorQuadril],
  },

  // ARTROSCOPIA
  {
    id: "easypass-multifire",
    name: "Passador de Sutura EasyPass – Multi-fire",
    description:
      "Passador de sutura reutilizável com sistema multi-disparo, indicado para procedimentos artroscópicos com alta precisão e eficiência.",
    indication: "Procedimentos artroscópicos gerais",
    category: "artroscopia",
    images: [easypassMultifire],
  },
  {
    id: "easypass-joelho",
    name: "Passador de Sutura EasyPass – Joelho / Menisco",
    description:
      "Instrumento desenvolvido para sutura de menisco e joelho, oferecendo controle e segurança durante o procedimento.",
    indication: "Sutura de menisco e joelho",
    category: "artroscopia",
    images: [easypassJoelho],
  },
  {
    id: "easypass-frog",
    name: "Passador de Sutura EasyPass – Frog",
    description:
      "Modelo específico com design ergonômico para acesso facilitado e precisão em procedimentos artroscópicos complexos.",
    indication: "Procedimentos artroscópicos complexos",
    category: "artroscopia",
    images: [easypassFrog],
  },
  {
    id: "canulas-tracport",
    name: "Cânulas TracPort (Silicone e Rosqueadas)",
    description:
      "Cânulas artroscópicas que garantem acesso seguro ao campo cirúrgico, disponíveis em versões de silicone e rosqueadas.",
    indication: "Acesso artroscópico",
    category: "artroscopia",
    images: [canulasTracport],
  },
  {
    id: "broca-retrograda",
    name: "Broca Retrógrada",
    description:
      "Instrumento ortopédico utilizado para perfuração controlada em reconstruções ligamentares e procedimentos artroscópicos.",
    indication: "Reconstrução ligamentar",
    category: "artroscopia",
    images: [brocaRetrograda],
  },

  // CIRURGIA GERAL / BARIÁTRICA
  {
    id: "easyus-ultrassonico",
    name: "Sistema Cirúrgico Ultrassônico easyUS™",
    description:
      "Sistema de energia ultrassônica indicado para dissecção e hemostasia precisa, reduzindo sangramento e trauma tecidual.",
    indication: "Dissecção e hemostasia",
    category: "cirurgia-geral",
    images: [easyusUltrassonico],
  },
  {
    id: "easylc-linear-cutter",
    name: "easyLC™ – Linear Cutter Stapler (Uso Único)",
    description:
      "Grampeador linear cortante descartável, com sistema de ajuste de altura do grampo, indicado para tecidos de diferentes espessuras em cirurgias gerais e bariátricas.",
    indication: "Cirurgias gerais e bariátricas",
    category: "cirurgia-geral",
    images: [easylcLinearCutter],
  },
  {
    id: "easycs-grampeador",
    name: "easyCS™ – Grampeador Circular",
    description:
      "Grampeador circular indicado para cirurgias abertas e endoscópicas, permitindo anastomoses seguras do tipo end-to-end, end-to-side e side-to-side, com alta precisão na formação do grampo.",
    indication: "Anastomoses cirúrgicas",
    category: "cirurgia-geral",
    images: [easycsGrampeador],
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
