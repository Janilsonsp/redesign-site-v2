import { type FormEvent, useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { categories, products } from "@/data/products";
import { siteConfig, whatsappLink } from "@/config/site";
import { getAttribution, trackEvent, trackLead } from "@/lib/analytics";
import { cn } from "@/lib/utils";

interface QuoteFormProps {
  defaultProduct?: string;
  compact?: boolean;
  className?: string;
}

const QuoteForm = ({ defaultProduct = "", compact = false, className }: QuoteFormProps) => {
  const formId = useId().replace(/[^a-zA-Z0-9-_]/g, "");
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [city, setCity] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [productSlug, setProductSlug] = useState(defaultProduct);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [opening, setOpening] = useState(false);

  const selectedProduct = useMemo(
    () => products.find((product) => product.slug === productSlug),
    [productSlug],
  );

  const productsByCategory = useMemo(
    () =>
      categories.map((category) => ({
        category,
        items: products.filter((product) => product.category === category.id),
      })),
    [],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      setError("Informe seu nome para continuar.");
      return;
    }

    if (!selectedProduct) {
      setError("Selecione o produto de interesse.");
      return;
    }

    setError("");
    setOpening(true);

    const attribution = getAttribution();
    const origin = [attribution?.utm_source, attribution?.utm_medium, attribution?.utm_campaign]
      .filter(Boolean)
      .join(" / ");

    const lines = [
      "Olá! Gostaria de solicitar um orçamento.",
      `Nome: ${name.trim()}`,
      institution.trim() ? `Instituição: ${institution.trim()}` : null,
      city.trim() ? `Cidade/UF: ${city.trim()}` : null,
      specialty ? `Especialidade: ${specialty}` : null,
      `Produto: ${selectedProduct.name}`,
      message.trim() ? `Mensagem: ${message.trim()}` : null,
      origin ? `Origem: ${origin}` : null,
    ].filter(Boolean);

    const url = whatsappLink(lines.join("\n"));

    trackLead("quote_form", {
      product_id: selectedProduct.id,
      product_name: selectedProduct.name,
      product_category: selectedProduct.category,
      has_institution: Boolean(institution.trim()),
      has_city: Boolean(city.trim()),
      utm_source: attribution?.utm_source,
      utm_medium: attribution?.utm_medium,
      utm_campaign: attribution?.utm_campaign,
    });

    trackEvent("begin_quote", {
      product_id: selectedProduct.id,
      product_category: selectedProduct.category,
    });

    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = url;
    }

    window.setTimeout(() => setOpening(false), 1200);
  };

  const inputClass =
    "h-11 w-full rounded-md border border-border bg-white px-3 text-base text-foreground sm:text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15";
  const labelClass = "mb-1.5 block text-xs font-semibold text-foreground";

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("text-left", className)}
      aria-describedby={`${formId}-privacy`}
    >
      <div className={cn("grid gap-4", compact ? "sm:grid-cols-1" : "sm:grid-cols-2")}>
        <div>
          <label className={labelClass} htmlFor={`${formId}-name`}>
            Seu nome <span className="text-primary">*</span>
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={inputClass}
            placeholder="Nome completo"
            autoComplete="name"
            required
          />
        </div>

        <div>
          <label className={labelClass} htmlFor={`${formId}-institution`}>
            Instituição
          </label>
          <input
            id={`${formId}-institution`}
            name="institution"
            value={institution}
            onChange={(event) => setInstitution(event.target.value)}
            className={inputClass}
            placeholder="Hospital, clínica ou consultório"
            autoComplete="organization"
          />
        </div>

        <div>
          <label className={labelClass} htmlFor={`${formId}-city`}>
            Cidade / UF
          </label>
          <input
            id={`${formId}-city`}
            name="city"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className={inputClass}
            placeholder="Ex.: São Paulo / SP"
            autoComplete="address-level2"
          />
        </div>

        <div>
          <label className={labelClass} htmlFor={`${formId}-specialty`}>
            Especialidade
          </label>
          <select
            id={`${formId}-specialty`}
            name="specialty"
            value={specialty}
            onChange={(event) => setSpecialty(event.target.value)}
            className={inputClass}
          >
            <option value="">Selecione</option>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className={labelClass} htmlFor={`${formId}-product`}>
          Produto de interesse <span className="text-primary">*</span>
        </label>
        <select
          id={`${formId}-product`}
          name="product"
          value={productSlug}
          onChange={(event) => setProductSlug(event.target.value)}
          className={inputClass}
          required
        >
          <option value="">Selecione um produto</option>
          {productsByCategory.map(({ category, items }) => (
            <optgroup key={category.id} label={category.name}>
              {items.map((product) => (
                <option key={product.id} value={product.slug}>
                  {product.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label className={labelClass} htmlFor={`${formId}-message`}>
          Mensagem
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={compact ? 3 : 4}
          className="w-full rounded-md border border-border bg-white px-3 py-2.5 text-base text-foreground sm:text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/15"
          placeholder="Conte o procedimento, a quantidade ou a dúvida técnica."
        />
      </div>

      {error && (
        <p className="mt-3 text-sm font-medium text-destructive" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#20BA5A] disabled:opacity-70"
        disabled={opening}
      >
        <MessageCircle className="h-5 w-5" fill="currentColor" strokeWidth={0} aria-hidden="true" />
        {opening ? "Abrindo o WhatsApp..." : "Continuar no WhatsApp"}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <p id={`${formId}-privacy`} className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Ao continuar, você será direcionado ao WhatsApp com os dados preenchidos.
        Nenhuma informação é armazenada neste site. Consulte a{" "}
        <Link to="/politica-de-privacidade" className="underline underline-offset-2 hover:text-primary">
          política de privacidade
        </Link>
        .
      </p>

      <p className="mt-2 text-xs text-muted-foreground">
        WhatsApp comercial: {siteConfig.whatsapp.display}
      </p>
    </form>
  );
};

export default QuoteForm;
