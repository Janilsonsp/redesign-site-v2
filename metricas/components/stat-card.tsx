import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type Tone = "navy" | "gold" | "blue" | "green" | "slate";

const toneClasses: Record<Tone, string> = {
  navy: "bg-brand-900/5 text-brand-800",
  gold: "bg-gold-500/10 text-gold-600",
  blue: "bg-sky-500/10 text-sky-700",
  green: "bg-emerald-500/10 text-emerald-700",
  slate: "bg-slate-100 text-slate-600",
};

type StatCardProps = {
  label: string;
  value: string;
  hint?: string;
  icon: LucideIcon;
  tone?: Tone;
};

export function StatCard({ label, value, hint, icon: Icon, tone = "navy" }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">{value}</p>
          {hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
        </div>
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", toneClasses[tone])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
