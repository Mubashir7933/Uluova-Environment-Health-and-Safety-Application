import { Suspense } from "react";
import { Building2, Factory, HardHat, Mountain } from "lucide-react";
import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { locationTypeLabel } from "@/lib/org-labels";
import { getLocationsWithDepartments } from "@/lib/org";
import type { LocationType } from "@/generated/prisma/enums";
import { AddDepartmentForm, AddLocationForm } from "./forms";

const typeIcon: Record<LocationType, typeof Building2> = {
  OFIS: Building2,
  MERKEZ: Factory,
  MADEN_OCAGI: Mountain,
  SANTIYE: HardHat,
};

export default function LocationsPage() {
  return (
    <>
      <Topbar title="Lokasyonlar" subtitle="Merkez, maden ocakları ve şantiyeler · birimler ve sorumlular" />
      <main className="grid flex-1 gap-6 p-6 xl:grid-cols-[1fr_340px]">
        <Suspense fallback={<p className="text-sm text-muted">Yükleniyor…</p>}>
          <LocationGrid />
        </Suspense>
        <div>
          <Card title="Yeni lokasyon" subtitle="Yeni ocak veya şantiye kod değişikliği gerektirmeden eklenir">
            <AddLocationForm />
          </Card>
        </div>
      </main>
    </>
  );
}

async function LocationGrid() {
  const locations = await getLocationsWithDepartments();

  return (
    <div className="grid content-start gap-4 lg:grid-cols-2">
      {locations.map((loc) => {
        const Icon = typeIcon[loc.type];
        const chiefs = loc.assignments.map((a) => a.user);
        return (
          <section key={loc.id} className="rounded-xl border border-line bg-panel p-5">
            <header className="flex items-start gap-3">
              <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/5 text-slate-300">
                <Icon className="size-4" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-semibold text-ink">{loc.name}</h2>
                <p className="text-xs text-muted">
                  {locationTypeLabel[loc.type]} · <span className="font-mono">{loc.code}</span>
                  {loc.city ? ` · ${loc.city}` : ""}
                </p>
              </div>
              <span className="text-xs tabular-nums text-faint">{loc._count.assignments} kişi</span>
            </header>

            <p className="mt-4 text-[11px] uppercase tracking-wider text-faint">Lokasyon sorumlusu</p>
            <p className="mt-1 text-sm text-slate-300">
              {chiefs.length ? chiefs.map((c) => `${c.fullName} (${c.title})`).join(", ") : <span className="text-faint">Atanmamış</span>}
            </p>

            <p className="mt-4 text-[11px] uppercase tracking-wider text-faint">Birimler ({loc.departments.length})</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {loc.departments.map((d) => (
                <li key={d.id} className="rounded-md bg-white/5 px-2 py-1 text-xs text-slate-300">
                  {d.name}
                </li>
              ))}
            </ul>
            <AddDepartmentForm locationId={loc.id} />
          </section>
        );
      })}
    </div>
  );
}
