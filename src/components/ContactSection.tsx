import { MapPin, Mail, Phone, MessageCircle, Clock, Instagram, Linkedin } from "lucide-react";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Endereço",
      content: "Av. Prof. Alfonso Bovero, 1057 – Conj. 78",
      subContent: "Pompeia – CEP 05019-011 – São Paulo/SP",
    },
    {
      icon: Mail,
      title: "E-mail",
      content: "comercial@c3surgicalmarket.com.br",
      link: "mailto:comercial@c3surgicalmarket.com.br",
    },
    {
      icon: Phone,
      title: "Telefone Fixo",
      content: "(11) 3873-4623",
      subContent: "Atendimento administrativo",
      link: "tel:+551138734623",
    },
    {
      icon: MessageCircle,
      title: "Comercial / WhatsApp",
      content: "(11) 98510-9056",
      subContent: "Atendimento principal",
      link: "https://wa.me/5511985109056",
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
      link: "https://www.instagram.com/c3surgicalmarket",
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      content: "C3 Surgical Market",
      link: "https://www.linkedin.com/company/c3-surgical-market/",
    },
  ];

  return (
    <section id="contato" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Contato
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
            Entre em contato conosco
          </h2>
          <p className="text-muted-foreground text-lg">
            Estamos à disposição para atender suas necessidades e esclarecer 
            qualquer dúvida sobre nossos produtos e serviços.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {contactInfo.map((item, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl border border-border p-6 text-center hover:shadow-card transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
              {item.link ? (
                <a
                  href={item.link}
                  target={item.link.startsWith("http") ? "_blank" : undefined}
                  rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="text-primary hover:underline break-all"
                >
                  {item.content}
                </a>
              ) : (
                <p className="text-muted-foreground text-sm">{item.content}</p>
              )}
              {item.subContent && (
                <p className="text-muted-foreground text-sm mt-1">{item.subContent}</p>
              )}
            </div>
          ))}
        </div>

        {/* Map */}
        <div className="mt-12 max-w-5xl mx-auto">
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.9084893548437!2d-46.68621372374431!3d-23.53082196084066!2m3!1f0!2f0!3f0!3m2!1f0!2i0!4f13.1!3m3!1m2!1s0x94ce57f13a94cf41%3A0x4c8a0b1c44c54c62!2sAv.%20Prof.%20Alfonso%20Bovero%2C%201057%20-%20Perdizes%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2005019-011!5e0!3m2!1spt-BR!2sbr!4v1704067200000!5m2!1spt-BR!2sbr"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização C3 Surgical Market"
              className="grayscale hover:grayscale-0 transition-all duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
