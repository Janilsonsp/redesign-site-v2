import type { Metadata } from "next";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import {
  Clock,
  Eye,
  HeartHandshake,
  MessageCircle,
  MousePointerClick,
  Users,
} from "lucide-react";
import { auth } from "@/auth";
import { BreakdownList } from "@/components/breakdown-list";
import { DashboardHeader } from "@/components/dashboard-header";
import { DeviceChart } from "@/components/device-chart";
import { ErrorPanel } from "@/components/error-panel";
import { LocationsTable, TopPagesTable } from "@/components/data-tables";
import { RangeTabs } from "@/components/range-tabs";
import { RealtimeCard } from "@/components/realtime-card";
import { SetupPanel } from "@/components/setup-panel";
import { StatCard } from "@/components/stat-card";
import { TrendChart } from "@/components/trend-chart";
import { getDashboardData, getRealtimeData, normalizeDays } from "@/lib/dashboard";
import { gaConfigured, missingGaEnv } from "@/lib/env";
import { formatDuration, formatNumber, formatPercent } from "@/lib/format";
import type { DashboardData, RealtimeData } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Visão geral",
};

const EMPTY_REALTIME: RealtimeData = { activeUsers: 0, pages: [], events: [] };

function SectionCard({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
          {description ? <p className="mt-1 text-xs text-slate-500">{description}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string | string[] }>;
}) {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/login");
  }

  const params = await searchParams;
  const days = normalizeDays(params.range);

  const header = <DashboardHeader email={session.user.email} name={session.user.name} />;

  if (!gaConfigured()) {
    return (
      <div className="min-h-screen">
        {header}
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <SetupPanel type="ga" missing={missingGaEnv()} />
        </main>
      </div>
    );
  }

  let data: DashboardData | undefined;
  let realtime = EMPTY_REALTIME;
  let loadError: unknown = null;

  try {
    const [dataResult, realtimeResult] = await Promise.allSettled([
      getDashboardData(days),
      getRealtimeData(),
    ]);

    if (dataResult.status === "rejected") {
      throw dataResult.reason;
    }

    data = dataResult.value;
    realtime = realtimeResult.status === "fulfilled" ? realtimeResult.value : EMPTY_REALTIME;
  } catch (error) {
    loadError = error;
    console.error("Erro ao carregar métricas do GA4", error);
  }

  if (loadError || !data) {
    return (
      <div className="min-h-screen">
        {header}
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <ErrorPanel
            message="Verifique se a service account tem acesso de Leitor à propriedade do GA4 e se a Analytics Data API está ativa no Google Cloud."
            details={
              process.env.NODE_ENV === "development" && loadError instanceof Error
                ? loadError.message
                : undefined
            }
          />
        </main>
      </div>
    );
  }

  const periodLabel = `Últimos ${days} dias`;

  return (
    <div className="min-h-screen">
        {header}

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-gold-600">Google Analytics 4</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">Visão geral</h1>
              <p className="mt-1 text-sm text-slate-500">{periodLabel} · fuso America/Sao_Paulo</p>
            </div>
            <RangeTabs current={days} />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            <StatCard
              label="Usuários"
              value={formatNumber(data.summary.users)}
              hint="Usuários ativos"
              icon={Users}
              tone="navy"
            />
            <StatCard
              label="Sessões"
              value={formatNumber(data.summary.sessions)}
              hint="Sessões iniciadas"
              icon={MousePointerClick}
              tone="blue"
            />
            <StatCard
              label="Visualizações"
              value={formatNumber(data.summary.views)}
              hint="Páginas vistas"
              icon={Eye}
              tone="slate"
            />
            <StatCard
              label="Tempo médio"
              value={formatDuration(data.summary.avgDuration)}
              hint="Duração da sessão"
              icon={Clock}
              tone="gold"
            />
            <StatCard
              label="Engajamento"
              value={formatPercent(data.summary.engagementRate)}
              hint="Sessões engajadas"
              icon={HeartHandshake}
              tone="green"
            />
            <StatCard
              label="Leads"
              value={formatNumber(data.summary.leads)}
              hint="Cliques de contato"
              icon={MessageCircle}
              tone="gold"
            />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <SectionCard
              title="Tráfego ao longo do tempo"
              description="Sessões e usuários por dia"
              className="lg:col-span-2"
            >
              <TrendChart data={data.trend} />
            </SectionCard>

            <RealtimeCard initial={realtime} />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <SectionCard title="Origem e canais" description="Sessões por canal de aquisição">
              <BreakdownList items={data.sources} valueLabel="sessões" />
            </SectionCard>

            <SectionCard title="Dispositivos" description="Usuários por tipo de dispositivo">
              <DeviceChart data={data.devices} />
            </SectionCard>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <SectionCard title="Páginas mais vistas" description="Top 10 páginas por visualizações">
              <TopPagesTable items={data.pages} />
            </SectionCard>

            <SectionCard title="Localização" description="Top 10 cidades por usuários">
              <LocationsTable items={data.locations} />
            </SectionCard>
          </div>

          <div className="mt-4">
            <SectionCard
              title="Conversões de contato"
              description="Cliques em WhatsApp, e-mail e telefone no site"
            >
              <BreakdownList
                items={data.conversions}
                valueLabel="conversões"
                emptyLabel="Nenhum clique de contato registrado no período. Os eventos aparecem após o visitante aceitar os cookies."
              />
            </SectionCard>
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Dados do Google Analytics 4 · atualização sob demanda · painel privado
          </p>
        </main>
      </div>
    );
}
