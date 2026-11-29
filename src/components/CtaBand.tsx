import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import HoneycombPattern from "@/components/brand/HoneycombPattern";
import { whatsappLink } from "@/config/site";

interface CtaBandProps {
  title?: string;
  description?: string;
}

const CtaBand = ({
  title = "Precisa de ajuda para escolher o produto?",
  description = "Fale com o time comercial e receba uma orientação objetiva sobre o portfólio.",
}: CtaBandProps) => (
  <section className="relative overflow-hidden bg-navy-950 py-14 text-white md:py-16">
    <div className="absolute inset-0" aria-hidden="true">
      <HoneycombPattern className="absolute inset-0 h-full w-full" opacity={0.06} />
    </div>
    <div className="container-wide relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold md:text-3xl">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-silver/65 md:text-base">{description}</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#20BA5A]"
        >
          <MessageCircle className="h-4 w-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
          Falar no WhatsApp
        </a>
        <Link
          to="/#orcamento"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-white/15 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          Solicitar orçamento
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </section>
);

export default CtaBand;
