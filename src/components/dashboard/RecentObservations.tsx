import { Card } from "@/components/ui/Card";
import { RiskBadge, StatusBadge } from "@/components/ui/Badges";
import { formatDate } from "@/lib/labels";
import type { Observation } from "@/lib/types";

export function RecentObservations({ items }: { items: Observation[] }) {
  return (
    <Card title="Son Bildirimler" subtitle="Tüm lokasyonlar">
      <div className="-mx-5 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="text-xs text-muted">
            <tr className="border-b border-line">
              <th className="px-5 pb-2 font-normal">No</th>
              <th className="px-2 pb-2 font-normal">Bildirim</th>
              <th className="px-2 pb-2 font-normal">Risk</th>
              <th className="px-2 pb-2 font-normal">Durum</th>
              <th className="px-5 pb-2 text-right font-normal">Tarih</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {items.map((o) => (
              <tr key={o.id} className="hover:bg-white/[0.02]">
                <td className="px-5 py-3 font-mono text-xs text-muted">{o.id}</td>
                <td className="px-2 py-3">
                  <p className="text-ink">{o.title}</p>
                  <p className="text-xs text-muted">
                    {o.department} · {o.location}
                  </p>
                </td>
                <td className="px-2 py-3"><RiskBadge risk={o.risk} /></td>
                <td className="px-2 py-3"><StatusBadge status={o.status} /></td>
                <td className="px-5 py-3 text-right tabular-nums text-muted">{formatDate(o.reportedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
