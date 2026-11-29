import {
  ArrowUpRight,
  Clock,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig, whatsappLink } from "@/config/site";

const contactInfo = [
  {
    icon: MapPin,
    title: "Endereço",
    content: "Av. Prof. Alfonso Bovero, 1057 – Conj. 78",
    subContent: "Perdizes – CEP 05019-011 – São Paulo/SP",
  },
  {
    icon: Mail,
    title: "E-mail",
    content: "comercial@c3surgicalmarket.com.br",
    href: "mailto:comercial@c3surgicalmarket.com.br",
  },
  {
    icon: Phone,
    title: "Telefone Fixo",
    content: "(11) 3873-4623",
    subContent: "Atendimento administrativo",
    href: "tel:+551138734623",
  },
  {
    icon: MessageCircle,
    title: "Comercial / WhatsApp",
    content: "(11) 98510-9056",
    subContent: "Atendimento principal",
    href: whatsappLink(),
    external: true,
  },
  {
    icon: Clock,
    title: "Horário de Atendimento",
    content: "Segunda a Sexta",
    subContent: "9h às 18h",
  },
  {
    icon: Instagram,
    title: "Instagram",
    content: "@c3surgicalmarket",
    href: siteConfig.social.instagram,
    external: true,
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    content: "C3 Surgical Market",
    href: siteConfig.social.linkedin,
    external: true,
  },
];

const ContactSection = () => (
  <section id="contato" className="border-b border-border bg-white py-20 md:py-28">
    <div className="container-wide">
      <div className="mx-auto max-w-3xl text-center">
        <SectionHeading
          align="center"
          eyebrow="Contato"
          title="Entre em contato conosco"
          lead="Estamos à disposição para atender suas necessidades e esclarecer qualquer dúvida sobre nossos produtos e serviços."
        />
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {contactInfo.map((item) => {
          const body = (
            <>
              <item.icon className="h-5 w-5 text-gold" strokeWidth={1.6} aria-hidden="true" />
              <h3 className="mt-4 text-sm font-semibold text-foreground">{item.title}</h3>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="mt-1 block break-words text-sm font-medium text-primary transition-colors hover:text-primary/80"
                >
                  {item.content}
                </a>
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">{item.content}</p>
              )}
              {item.subContent && (
                <p className="mt-1 text-sm text-muted-foreground">{item.subContent}</p>
              )}
              {item.title === "Endereço" && (
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Av.+Prof.+Alfonso+Bovero,+1057,+S%C3%A3o+Paulo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  Abrir no Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </>
          );

          return (
            <div
              key={item.title}
              className="rounded-lg border border-border bg-paper p-6 transition-colors hover:border-gold/40 hover:bg-white"
            >
              {body}
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default ContactSection;
