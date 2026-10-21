import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { formatNumber } from "@/lib/format";
import type { LocationItem, PageItem } from "@/lib/types";

function TableShell({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">{children}</table>
    </div>
  );
}

function TableHead({ children }: { children: ReactNode }) {
  return (
    <thead>
      <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">{children}</tr>
    </thead>
  );
}

function TableBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-slate-100">{children}</tbody>;
}

export function TopPagesTable({ items }: { items: PageItem[] }) {
  if (!items.length) {
    return <p className="py-10 text-center text-sm text-slate-500">Sem dados no período.</p>;
  }

  return (
    <TableShell>
      <TableHead>
        <th className="py-2 pr-4 font-medium">Página</th>
        <th className="py-2 text-right font-medium">Visualizações</th>
      </TableHead>
      <TableBody>
        {items.map((item) => (
          <tr key={item.path}>
            <td className="max-w-[22rem] py-3 pr-4">
              <a
                href={`https://c3surgicalmarket.com.br${item.path}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex max-w-full items-center gap-1.5 text-slate-700 hover:text-brand-700"
              >
                <span className="truncate">{item.path}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
              </a>
            </td>
            <td className="py-3 text-right tabular-nums text-slate-600">{formatNumber(item.views)}</td>
          </tr>
        ))}
      </TableBody>
    </TableShell>
  );
}

export function LocationsTable({ items }: { items: LocationItem[] }) {
  if (!items.length) {
    return <p className="py-10 text-center text-sm text-slate-500">Sem dados no período.</p>;
  }

  return (
    <TableShell>
      <TableHead>
        <th className="py-2 pr-4 font-medium">Cidade</th>
        <th className="py-2 pr-4 font-medium">Estado</th>
        <th className="py-2 text-right font-medium">Usuários</th>
      </TableHead>
      <TableBody>
        {items.map((item, index) => (
          <tr key={`${item.city}-${item.region}-${index}`}>
            <td className="py-3 pr-4 text-slate-700">{item.city}</td>
            <td className="py-3 pr-4 text-slate-500">{item.region}</td>
            <td className="py-3 text-right tabular-nums text-slate-600">{formatNumber(item.users)}</td>
          </tr>
        ))}
      </TableBody>
    </TableShell>
  );
}
