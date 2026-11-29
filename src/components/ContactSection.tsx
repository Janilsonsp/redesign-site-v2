import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig, whatsappLink } from "@/config/site";

const contactItems = [
  {
    icon: MessageCircle,
    label: "WhatsApp comercial",
    value: siteConfig.whatsapp.display,
    href: whatsappLink(),
    external: true,
  },
  {
    icon: Phone,
    label: "Telefone fixo",
    value: siteConfig.phone.display,
    href: `tel:+${siteConfig.phone.number}`,
  },
  {
    icon: Mail,
    label: "E-mail comercial",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Clock,
    label: "Atendimento",
    value: siteConfig.hours,
  },
];

const ContactSection = () => (
  <section id="contato" className="border-b border-border bg-white py-20 md:py-28">
    <div className="container-wide">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Contato"
            title="Fale com a C3."
            lead="Atendimento consultivo para hospitais, clínicas e profissionais da saúde."
          />

          <div className="mt-8 rounded-lg border border-border bg-paper p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-foreground">Endereço</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.district} — {siteConfig.address.city}/{siteConfig.address.state}
                  <br />
                  CEP {siteConfig.address.zip}
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Av.+Prof.+Alfonso+Bovero,+1057,+S%C3%A3o+Paulo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  Abrir no Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <Link
            to="/#orcamento"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-md bg-navy-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Solicitar orçamento
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {contactItems.map((item) => {
            const content = (
              <>
                <item.icon className="h-5 w-5 text-gold" strokeWidth={1.6} aria-hidden="true" />
                <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {item.label}
                </p>
                <p className="mt-1 break-words text-sm font-semibold text-foreground">{item.value}</p>
              </>
            );

            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="rounded-lg border border-border bg-paper p-6 transition-colors hover:border-gold/40 hover:bg-white"
              >
                {content}
              </a>
            ) : (
              <div key={item.label} className="rounded-lg border border-border bg-paper p-6">
                {content}
              </div>
            );
          })}

          <div className="rounded-lg border border-border bg-navy-950 p-6 text-white sm:col-span-2">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-gold">
              Redes sociais
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-silver/70 transition-colors hover:text-white"
              >
                Instagram
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-silver/70 transition-colors hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ContactSection;
