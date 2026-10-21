import { KeyRound, Settings2 } from "lucide-react";

type SetupPanelProps = {
  type: "ga" | "auth";
  missing: string[];
};

export function SetupPanel({ type, missing }: SetupPanelProps) {
  const isGa = type === "ga";

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
          {isGa ? <Settings2 className="h-5 w-5" /> : <KeyRound className="h-5 w-5" />}
        </div>
        <div className="min-w-0">
          <h2 className="font-semibold text-amber-950">
            {isGa ? "Falta configurar o acesso ao GA4" : "Falta configurar o login"}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-amber-900">
            {isGa
              ? "O dashboard está pronto, mas ainda não consegue ler os dados da propriedade do Google Analytics."
              : "O login com Google ainda não está configurado neste ambiente."}
          </p>

          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-amber-800">Variáveis ausentes</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {missing.map((item) => (
              <li key={item} className="rounded-md bg-amber-100 px-2 py-1 font-mono text-xs text-amber-900">
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 text-sm text-amber-900">
            {isGa ? (
              <>
                <p>1. Crie uma service account no Google Cloud e ative a Analytics Data API.</p>
                <p>2. Gere uma chave JSON e copie o e-mail e a chave privada para as variáveis acima.</p>
                <p>3. No GA4, em Admin → Acesso à propriedade, adicione o e-mail da service account como Leitor.</p>
              </>
            ) : (
              <>
                <p>1. Crie um OAuth Client (Web) no Google Cloud para o domínio do dashboard.</p>
                <p>2. Cadastre a redirect URI `/api/auth/callback/google`.</p>
                <p>3. Adicione `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` e `AUTH_SECRET` na Vercel.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
