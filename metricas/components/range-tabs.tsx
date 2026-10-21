import Link from "next/link";
import { cn } from "@/lib/cn";

const RANGES = [
  { value: 7, label: "7 dias" },
  { value: 28, label: "28 dias" },
  { value: 90, label: "90 dias" },
];

export function RangeTabs({ current }: { current: number }) {
  return (
    <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
      {RANGES.map((range) => {
        const active = range.value === current;

        return (
          <Link
            key={range.value}
            href={`/?range=${range.value}`}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              active ? "bg-brand-900 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
            )}
          >
            {range.label}
          </Link>
        );
      })}
    </div>
  );
}
