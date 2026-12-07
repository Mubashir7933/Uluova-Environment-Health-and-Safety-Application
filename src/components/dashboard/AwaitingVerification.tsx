import { ClipboardCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { RiskBadge, StatusBadge } from "@/components/ui/Badges";
import type { Observation } from "@/lib/types";

export function AwaitingVerification({ items }: { items: Observation[] }) {
  return (
    <Card
      title="Onay Bekleyen İşlemler"
      subtitle="Sorumlu tarafından çözüldü olarak işaretlendi — doğrulamanız gerekiyor"
      action={<span className="text-xs tabular-nums text-muted">{items.length} kayıt</span>}
    >
      <ul className="divide-y divide-line">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            <ClipboardCheck className="size-5 shrink-0 text-blue-400" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">{item.title}</p>
              <p className="truncate text-xs text-muted">
                {item.department} · {item.location} · <span className="font-mono">{item.id}</span>
              </p>
            </div>
            <div className="hidden sm:block">
              <RiskBadge risk={item.risk} />
            </div>
            <StatusBadge status={item.status} />
          </li>
        ))}
      </ul>
    </Card>
  );
}
