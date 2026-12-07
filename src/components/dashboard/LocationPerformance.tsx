import { Card } from "@/components/ui/Card";
import type { Location } from "@/lib/types";

function barColor(rate: number) {
  if (rate >= 80) return "bg-emerald-500";
  if (rate >= 60) return "bg-amber-500";
  return "bg-red-500";
}

export function LocationPerformance({ locations }: { locations: Location[] }) {
  return (
    <Card title="Lokasyon Durumu" subtitle="Doğrulanmış düzeltici faaliyet tamamlanma oranı">
      <ul className="space-y-4">
        {locations.map((loc) => (
          <li key={loc.id}>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <span className="text-ink">{loc.name}</span>
              <span className="tabular-nums text-muted">%{loc.completionRate}</span>
            </div>
            <div
              className="h-2 rounded-full bg-track"
              role="progressbar"
              aria-label={loc.name}
              aria-valuenow={loc.completionRate}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className={`h-2 rounded-full ${barColor(loc.completionRate)}`}
                style={{ width: `${loc.completionRate}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
