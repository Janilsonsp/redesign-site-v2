"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatNumber } from "@/lib/format";
import type { TrendPoint } from "@/lib/types";

export function TrendChart({ data }: { data: TrendPoint[] }) {
  if (!data.length) {
    return <p className="py-16 text-center text-sm text-slate-500">Sem dados no período.</p>;
  }

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 12, right: 8, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="sessions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0b2540" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#0b2540" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="users" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#d4a017" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#d4a017" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={false}
            axisLine={false}
            minTickGap={24}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "#64748b" }}
            tickLine={false}
            axisLine={false}
            width={52}
            tickFormatter={(value) => formatNumber(Number(value))}
          />
          <Tooltip
            formatter={(value) => formatNumber(Number(value))}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid #e2e8f0",
              fontSize: 12,
              boxShadow: "0 10px 30px -12px rgba(15, 23, 42, 0.25)",
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
          <Area
            type="monotone"
            dataKey="sessions"
            name="Sessões"
            stroke="#0b2540"
            strokeWidth={2}
            fill="url(#sessions)"
          />
          <Area
            type="monotone"
            dataKey="users"
            name="Usuários"
            stroke="#d4a017"
            strokeWidth={2}
            fill="url(#users)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
