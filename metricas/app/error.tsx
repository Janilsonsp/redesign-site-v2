"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-lg font-semibold text-slate-900">Algo deu errado</h1>
        <p className="mt-2 text-sm text-slate-600">
          Não foi possível carregar o painel agora. Tente novamente em instantes.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 rounded-lg bg-brand-900 px-4 py-2 text-sm font-medium text-white hover:bg-brand-800"
        >
          Tentar novamente
        </button>
        {process.env.NODE_ENV === "development" ? (
          <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
            {error.message}
          </pre>
        ) : null}
      </div>
    </div>
  );
}
