import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import Seo from "@/components/Seo";
import { whatsappLink } from "@/config/site";

const NotFound = () => (
  <>
    <Seo
      title="Página não encontrada | C3 Surgical Market"
      description="A página que você procura não existe ou foi movida."
      path="/404"
      noindex
    />

    <section className="bg-paper pt-28 md:pt-36">
      <div className="container-wide flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-gold">Erro 404</p>
        <h1 className="mt-4 text-4xl font-semibold text-foreground md:text-5xl">
          Página não encontrada.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
          O endereço pode ter sido alterado ou o conteúdo não está mais disponível.
          Você pode voltar ao início ou explorar o catálogo de produtos.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-navy-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            Voltar ao início
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/produtos"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-white px-5 text-sm font-semibold text-foreground transition-colors hover:border-gold/50"
          >
            Ver produtos
          </Link>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#20BA5A]"
          >
            <MessageCircle className="h-4 w-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  </>
);

export default NotFound;
