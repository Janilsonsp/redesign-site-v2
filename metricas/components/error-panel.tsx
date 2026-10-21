import { AlertTriangle } from "lucide-react";

export function ErrorPanel({ message, details }: { message: string; details?: string }) {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-rose-200 bg-rose-50 p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h2 className="font-semibold text-rose-950">Não foi possível carregar as métricas</h2>
          <p className="mt-1 text-sm leading-relaxed text-rose-900">{message}</p>
          {details ? (
            <details className="mt-3">
              <summary className="cursor-pointer text-xs font-medium text-rose-800">Detalhes técnicos</summary>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-white/70 p-3 text-xs text-rose-900">{details}</pre>
            </details>
          ) : null}
        </div>
      </div>
    </div>
  );
}
