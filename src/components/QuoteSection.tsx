import { Mail, MessageCircle, Phone } from "lucide-react";
import HoneycombPattern from "@/components/brand/HoneycombPattern";
import SectionHeading from "@/components/SectionHeading";
import QuoteForm from "@/components/QuoteForm";
import { siteConfig, whatsappLink } from "@/config/site";

const QuoteSection = () => (
  <section id="orcamento" className="relative overflow-hidden bg-navy-950 py-20 text-white md:py-28">
    <div className="absolute inset-0" aria-hidden="true">
      <HoneycombPattern className="absolute inset-0 h-full w-full" opacity={0.06} />
      <div className="absolute inset-0 grid-lines opacity-40" />
    </div>

    <div className="container-wide relative z-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div>
        <SectionHeading
          eyebrow="Orçamento"
          title="Solicite uma proposta com o produto já selecionado."
          lead="Preencha o essencial. O botão abre o WhatsApp comercial com a sua mensagem organizada para o time."
          light
        />

        <div className="mt-10 space-y-4">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-gold/40"
          >
            <MessageCircle className="h-5 w-5 text-gold" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold text-white">
                {siteConfig.whatsapp.display}
              </span>
              <span className="block text-xs text-silver/55">WhatsApp comercial</span>
            </span>
          </a>
          <a
            href={`tel:+${siteConfig.phone.number}`}
            className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-gold/40"
          >
            <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold text-white">
                {siteConfig.phone.display}
              </span>
              <span className="block text-xs text-silver/55">Telefone fixo</span>
            </span>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-gold/40"
          >
            <Mail className="h-5 w-5 text-gold" aria-hidden="true" />
            <span>
              <span className="block break-all text-sm font-semibold text-white">
                {siteConfig.email}
              </span>
              <span className="block text-xs text-silver/55">E-mail comercial</span>
            </span>
          </a>
        </div>

        <p className="mt-8 text-xs leading-relaxed text-silver/50">
          Atendimento comercial: {siteConfig.hours}.
        </p>
      </div>

      <div className="rounded-lg border border-white/10 bg-white p-6 text-foreground shadow-lift md:p-8">
        <QuoteForm />
      </div>
    </div>
  </section>
);

export default QuoteSection;
