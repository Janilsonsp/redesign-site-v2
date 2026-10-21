"use client";

import { useEffect, useState } from "react";
import { Radio } from "lucide-react";
import { formatDateTime, formatNumber } from "@/lib/format";
import type { RealtimeData } from "@/lib/types";

export function RealtimeCard({ initial }: { initial: RealtimeData }) {
  const [data, setData] = useState(initial);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const response = await fetch("/api/realtime", { cache: "no-store" });
        if (!response.ok) throw new Error("realtime request failed");
        const next = (await response.json()) as RealtimeData;
        if (!active) return;
        setData(next);
        setUpdatedAt(new Date());
        setFailed(false);
      } catch {
        if (active) setFailed(true);
      }
    };

    void load();
    const interval = window.setInterval(load, 30000);

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <h2 className="text-sm font-semibold text-slate-900">Tempo real</h2>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {updatedAt ? `Atualizado às ${formatDateTime(updatedAt)}` : "Atualiza a cada 30 segundos"}
          </p>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-700">
          <Radio className="h-5 w-5" />
        </div>
      </div>

      <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">
        {formatNumber(data.activeUsers)}
        <span className="ml-2 text-sm font-normal text-slate-500">
          {data.activeUsers === 1 ? "usuário ativo" : "usuários ativos"}
        </span>
      </p>

      {failed ? <p className="mt-2 text-xs text-amber-600">Não foi possível atualizar agora.</p> : null}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <h3 className="text-xs font-medium uppercase tracking-wide text-slate-500">Páginas agora</h3>
          <ul className="mt-2 space-y-1.5 text-sm">
            {data.pages.length ? (
              data.pages.map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-3">
                  <span className="truncate text-slate-600">{item.label}</span>
                  <span className="tabular-nums text-slate-500">{formatNumber(item.value)}</span>
                </li>
              ))
            ) : (
              <li className="text-slate-400">Nenhum acesso agora.</li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-medium uppercase tracking-wide text-slate-500">Eventos agora</h3>
          <ul className="mt-2 space-y-1.5 text-sm">
            {data.events.length ? (
              data.events.map((item) => (
                <li key={item.label} className="flex items-center justify-between gap-3">
                  <span className="truncate text-slate-600">{item.label}</span>
                  <span className="tabular-nums text-slate-500">{formatNumber(item.value)}</span>
                </li>
              ))
            ) : (
              <li className="text-slate-400">Nenhum evento agora.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
