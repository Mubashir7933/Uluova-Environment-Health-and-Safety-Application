import { AwaitingVerification } from "@/components/dashboard/AwaitingVerification";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { LocationPerformance } from "@/components/dashboard/LocationPerformance";
import { MonthlyTrendChart } from "@/components/dashboard/MonthlyTrendChart";
import { RecentObservations } from "@/components/dashboard/RecentObservations";
import { Topbar } from "@/components/layout/Topbar";
import {
  awaitingVerification,
  engineerKpis,
  locations,
  monthlyTrend,
  recentObservations,
} from "@/lib/mock-data";

// Çevre Mühendisi (Environmental Engineer) dashboard — Chunk 1.
export default function DashboardPage() {
  return (
    <>
      <Topbar title="Çevre Mühendisi Paneli" subtitle="Tüm operasyonel lokasyonlar · Örnek veri" />
      <main className="flex-1 space-y-6 p-6">
        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          {engineerKpis.map((k) => (
            <KpiCard key={k.label} {...k} />
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-5">
          <div className="xl:col-span-3">
            <MonthlyTrendChart data={monthlyTrend} />
          </div>
          <div className="xl:col-span-2">
            <LocationPerformance locations={locations} />
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-5">
          <div className="xl:col-span-2">
            <AwaitingVerification items={awaitingVerification} />
          </div>
          <div className="xl:col-span-3">
            <RecentObservations items={recentObservations} />
          </div>
        </div>

        <p className="text-[11px] text-faint">
          Örnek veriler gösterilmektedir; gerçek ULUOVA istatistikleri değildir.
        </p>
      </main>
    </>
  );
}
