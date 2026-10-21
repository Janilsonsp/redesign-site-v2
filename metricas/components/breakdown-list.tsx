import { formatNumber, formatPercent } from "@/lib/format";
import type { BreakdownItem } from "@/lib/types";

type BreakdownListProps = {
  items: BreakdownItem[];
  valueLabel?: string;
  emptyLabel?: string;
};

export function BreakdownList({
  items,
  valueLabel = "acessos",
  emptyLabel = "Sem dados no período.",
}: BreakdownListProps) {
  if (!items.length) {
    return <p className="py-10 text-center text-sm text-slate-500">{emptyLabel}</p>;
  }

  const total = items.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const ratio = total > 0 ? item.value / total : 0;

        return (
          <div key={item.label}>
            <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
              <span className="truncate font-medium text-slate-700">{item.label}</span>
              <span className="shrink-0 tabular-nums text-slate-500">
                {formatNumber(item.value)} <span className="text-xs">({formatPercent(ratio)})</span>
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand-800 to-brand-600"
                style={{ width: `${Math.max(ratio * 100, 2)}%` }}
              />
            </div>
          </div>
        );
      })}
      <p className="pt-1 text-xs text-slate-400">
        Total: {formatNumber(total)} {valueLabel}
      </p>
    </div>
  );
}
