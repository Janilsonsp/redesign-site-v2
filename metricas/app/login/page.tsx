import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { LogIn, ShieldCheck } from "lucide-react";
import { auth, signIn } from "@/auth";
import { SetupPanel } from "@/components/setup-panel";
import { ALLOWED_EMAIL_DOMAIN, authConfigured, missingAuthEnv } from "@/lib/env";

export const metadata: Metadata = {
  title: "Entrar",
};

export default async function LoginPage() {
  const session = await auth();

  if (session?.user) {
    redirect("/");
  }

  const configured = authConfigured();

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-900 p-6">
      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-brand-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="rounded-3xl border border-white/10 bg-white p-8 shadow-2xl">
          <Image
            src="/c3-logo.png"
            alt="C3 Surgical Market"
            width={200}
            height={50}
            priority
            className="h-11 w-auto"
          />

          <h1 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">Métricas do site</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Painel interno de acessos, origens de tráfego e conversões da C3 Surgical Market.
          </p>

          {configured ? (
            <>
              <form
                className="mt-8"
                action={async () => {
                  "use server";
                  await signIn("google", { redirectTo: "/" });
                }}
              >
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
                >
                  <LogIn className="h-4 w-4" />
                  Entrar com Google
                </button>
              </form>

              <div className="mt-6 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <p>
                  Acesso restrito a contas Google Workspace{" "}
                  <strong className="font-semibold text-slate-800">@{ALLOWED_EMAIL_DOMAIN}</strong>. Outros domínios
                  serão bloqueados.
                </p>
              </div>
            </>
          ) : (
            <div className="mt-8">
              <SetupPanel type="auth" missing={missingAuthEnv()} />
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-white/50">
          C3 Surgical Market — painel privado. Conteúdo não indexado.
        </p>
      </div>
    </main>
  );
}
