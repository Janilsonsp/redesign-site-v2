import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { faqItems } from "@/data/faq";
import { trackFaqOpen } from "@/lib/analytics";

const FAQSection = () => (
  <section className="border-b border-border bg-paper py-20 md:py-28">
    <div className="container-wide grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <div>
        <SectionHeading
          eyebrow="Dúvidas"
          title="Perguntas frequentes."
          lead="Se a sua dúvida não estiver aqui, fale com o time comercial."
        />
        <Link
          to="/#orcamento"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
        >
          Solicitar orçamento
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="divide-y divide-border border-y border-border">
        {faqItems.map((item) => (
          <details
            key={item.question}
            className="group py-1"
            onToggle={(event) => {
              if ((event.target as HTMLDetailsElement).open) {
                trackFaqOpen(item.question);
              }
            }}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-sm font-semibold text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
              {item.question}
              <ChevronDown
                className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQSection;
