export const siteConfig = {
  name: "C3 Surgical Market",
  shortName: "C3 Surgical",
  url: "https://c3surgicalmarket.com.br",
  description:
    "Distribuidora de instrumentais, implantes e biomateriais cirúrgicos para ortopedia, artroscopia e cirurgia geral.",
  whatsapp: {
    number: "5511985109056",
    display: "(11) 98510-9056",
    defaultMessage:
      "Olá! Gostaria de falar com um especialista sobre os produtos da C3 Surgical Market.",
  },
  phone: {
    number: "551138734623",
    display: "(11) 3873-4623",
  },
  email: "comercial@c3surgicalmarket.com.br",
  address: {
    street: "Av. Prof. Alfonso Bovero, 1057 - Conj. 78",
    district: "Perdizes",
    city: "São Paulo",
    state: "SP",
    zip: "05019-011",
    country: "BR",
  },
  hours: "Segunda a sexta, das 9h às 18h",
  social: {
    instagram: "https://www.instagram.com/c3surgicalmarket",
    linkedin: "https://www.linkedin.com/company/c3-surgical-market/",
  },
  developer: {
    name: "JDWebStudio",
    whatsapp: "5511966420960",
    display: "(11) 96642-0960",
  },
  nav: [
    { href: "/#sobre", label: "Sobre" },
    { href: "/produtos", label: "Produtos" },
    { href: "/#especialidades", label: "Especialidades" },
    { href: "/#diferenciais", label: "Diferenciais" },
    { href: "/#contato", label: "Contato" },
  ],
} as const;

export function whatsappLink(message?: string) {
  const text = message?.trim() || siteConfig.whatsapp.defaultMessage;
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(text)}`;
}

export function productWhatsappLink(productName: string) {
  return whatsappLink(
    `Olá! Gostaria de solicitar um orçamento para o produto: ${productName}.`,
  );
}
