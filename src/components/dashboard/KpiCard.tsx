import type { Kpi } from "@/lib/types";

const toneColor: Record<Kpi["tone"], string> = {
  neutral: "text-slate-300",
  danger: "text-red-400",
  warning: "text-amber-400",
  info: "text-blue-400",
  success: "text-emerald-400",
};

const toneBar: Record<Kpi["tone"], string> = {
  neutral: "bg-slate-500",
  danger: "bg-red-500",
  warning: "bg-amber-500",
  info: "bg-blue-500",
  success: "bg-emerald-500",
};

export function KpiCard({ label, value, tone, hint }: Kpi) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-line bg-panel px-5 py-4">
      <span className={`absolute inset-y-0 left-0 w-1 ${toneBar[tone]}`} aria-hidden />
      <p className="text-xs text-muted">{label}</p>
      <p className={`mt-1 text-3xl font-semibold tabular-nums ${toneColor[tone]}`}>{value}</p>
      {hint && <p className="mt-1 text-[11px] text-faint">{hint}</p>}
    </div>
  );
}
