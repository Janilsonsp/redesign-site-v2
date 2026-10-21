import Image from "next/image";
import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { signOut } from "@/auth";

type DashboardHeaderProps = {
  email?: string | null;
  name?: string | null;
};

export function DashboardHeader({ email, name }: DashboardHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-4">
          <Image
            src="/c3-logo.png"
            alt="C3 Surgical Market"
            width={200}
            height={50}
            priority
            className="h-10 w-auto"
          />
          <div className="hidden h-10 w-px bg-slate-200 sm:block" />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-900">Métricas</p>
            <p className="text-xs text-slate-500">Painel de acessos do site</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="https://c3surgicalmarket.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Ver site
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="https://analytics.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            Abrir GA4
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          <div className="hidden h-8 w-px bg-slate-200 sm:block" />

          <div className="text-right">
            <p className="max-w-[16rem] truncate text-sm font-medium text-slate-800">{name || email || "Usuário"}</p>
            {name && email ? <p className="max-w-[16rem] truncate text-xs text-slate-500">{email}</p> : null}
          </div>

          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sair
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
