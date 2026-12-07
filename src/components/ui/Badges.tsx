import { riskLabel, statusLabel } from "@/lib/labels";
import type { ActionStatus, RiskLevel } from "@/lib/types";

const riskStyles: Record<RiskLevel, string> = {
  kritik: "bg-red-500/15 text-red-300 ring-red-500/30",
  yuksek: "bg-orange-500/15 text-orange-300 ring-orange-500/30",
  orta: "bg-amber-400/10 text-amber-200 ring-amber-400/25",
  dusuk: "bg-emerald-500/10 text-emerald-300 ring-emerald-500/25",
};

const statusStyles: Record<ActionStatus, string> = {
  yeni: "bg-orange-500/15 text-orange-300 ring-orange-500/30",
  atandi: "bg-slate-500/15 text-slate-300 ring-slate-500/30",
  islemde: "bg-amber-400/10 text-amber-200 ring-amber-400/25",
  cozuldu: "bg-teal-500/15 text-teal-300 ring-teal-500/30",
  onay_bekliyor: "bg-blue-500/15 text-blue-300 ring-blue-500/30",
  revizyon: "bg-red-500/15 text-red-300 ring-red-500/30",
  kapatildi: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
};

const base = "inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ring-inset";

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return <span className={`${base} ${riskStyles[risk]}`}>{riskLabel[risk]}</span>;
}

export function StatusBadge({ status }: { status: ActionStatus }) {
  return <span className={`${base} ${statusStyles[status]}`}>{statusLabel[status]}</span>;
}
