"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatNumber, formatPercent } from "@/lib/format";
import type { BreakdownItem } from "@/lib/types";

const COLORS = ["#0b2540", "#d4a017", "#3b82f6", "#10b981", "#94a3b8"];

export function DeviceChart({ data }: { data: BreakdownItem[] }) {
  if (!data.length) {
    return <p className="py-10 text-center text-sm text-slate-500">Sem dados no período.</p>;
  }

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <div className="h-44 w-44 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              innerRadius={48}
              outerRadius={72}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((item, index) => (
                <Cell key={item.label} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => formatNumber(Number(value))}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #e2e8f0",
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="w-full space-y-2">
        {data.map((item, index) => (
          <div key={item.label} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex min-w-0 items-center gap-2 text-slate-700">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="truncate">{item.label}</span>
            </span>
            <span className="shrink-0 tabular-nums text-slate-500">
              {formatNumber(item.value)}{" "}
              <span className="text-xs">({formatPercent(total > 0 ? item.value / total : 0)})</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
