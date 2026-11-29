import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp, Cookie } from "lucide-react";
import { getConsent, onOpenConsentPreferences, setConsent } from "@/lib/analytics";

type ConsentStatus = "granted" | "denied";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [currentConsent, setCurrentConsent] = useState<ConsentStatus | null>(null);

  useEffect(() => {
    setCurrentConsent(getConsent());
    if (getConsent() === null) setVisible(true);

    return onOpenConsentPreferences(() => {
      setCurrentConsent(getConsent());
      setShowDetails(false);
      setVisible(true);
    });
  }, []);

  const handleChoice = (status: ConsentStatus) => {
    setConsent(status);
    setCurrentConsent(status);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-labelledby="cookie-consent-title"
      className="fixed bottom-24 left-4 right-4 z-[60] rounded-lg border border-border bg-white p-5 shadow-lift sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-paper">
          <Cookie className="h-5 w-5 text-gold" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <h2 id="cookie-consent-title" className="font-semibold text-foreground">
            Sua privacidade
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Usamos cookies do Google Analytics para medir a audiência e melhorar o
            site. Nenhum cookie de análise é gravado antes do seu consentimento.
          </p>

          {showDetails && (
            <div className="mt-2 space-y-1 text-xs leading-relaxed text-muted-foreground">
              <p>
                Ao aceitar, o Google Analytics pode gravar cookies (como <code>_ga</code> e{" "}
                <code>_ga_*</code>) para contar visitas, identificar a origem do tráfego
                e as páginas mais acessadas.
              </p>
              <p>
                Você pode mudar de ideia a qualquer momento em{" "}
                <strong className="text-foreground">Preferências de cookies</strong> no
                rodapé. Consulte a{" "}
                <Link to="/politica-de-privacidade" className="underline underline-offset-2 hover:text-primary">
                  política de privacidade
                </Link>
                .
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowDetails((value) => !value)}
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            {showDetails ? "Ocultar detalhes" : "Saiba mais"}
            {showDetails ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </button>

          {currentConsent && (
            <p className="mt-2 text-xs text-muted-foreground">
              Preferência atual: {currentConsent === "granted" ? "aceito" : "recusado"}.
            </p>
          )}
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          className="inline-flex h-10 flex-1 items-center justify-center rounded-md border border-border bg-white text-sm font-semibold text-foreground transition-colors hover:bg-paper"
          onClick={() => handleChoice("denied")}
        >
          Recusar
        </button>
        <button
          type="button"
          className="inline-flex h-10 flex-1 items-center justify-center rounded-md bg-navy-950 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          onClick={() => handleChoice("granted")}
        >
          Aceitar
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
