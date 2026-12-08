import { Suspense } from "react";
import { Topbar } from "@/components/layout/Topbar";
import { Card } from "@/components/ui/Card";
import { roleLabel } from "@/lib/org-labels";
import { getLocationOptions, getPersonnel } from "@/lib/org";
import { AddPersonForm } from "./forms";

export default function PersonnelPage() {
  return (
    <>
      <Topbar title="Personel" subtitle="Roller ve sorumluluk alanları · bildirim yönlendirmesinin temeli" />
      <main className="grid flex-1 gap-6 p-6 xl:grid-cols-[1fr_340px]">
        <Suspense fallback={<p className="text-sm text-muted">Yükleniyor…</p>}>
          <PersonnelTable />
        </Suspense>
        <div>
          <Card title="Yeni personel" subtitle="Rol ve sorumlu olduğu lokasyon / birim">
            <Suspense fallback={<p className="text-sm text-muted">Yükleniyor…</p>}>
              <PersonForm />
            </Suspense>
          </Card>
        </div>
      </main>
    </>
  );
}

async function PersonForm() {
  return <AddPersonForm locations={await getLocationOptions()} />;
}

async function PersonnelTable() {
  const people = await getPersonnel();

  return (
    <Card title={`Personel listesi (${people.length})`} subtitle="Örnek kişiler — isimler kurgusaldır">
      <div className="-mx-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="text-xs text-muted">
            <tr className="border-b border-line">
              <th className="px-5 pb-2 font-normal">Ad soyad</th>
              <th className="px-2 pb-2 font-normal">Rol</th>
              <th className="px-2 pb-2 font-normal">Sorumluluk alanı</th>
              <th className="px-5 pb-2 font-normal">E-posta</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {people.map((p) => (
              <tr key={p.id} className="align-top hover:bg-white/[0.02]">
                <td className="px-5 py-3">
                  <p className="text-ink">{p.fullName}</p>
                  {p.title && <p className="text-xs text-muted">{p.title}</p>}
                </td>
                <td className="px-2 py-3">
                  <span className="whitespace-nowrap rounded-full bg-blue-500/10 px-2.5 py-0.5 text-[11px] text-blue-300 ring-1 ring-inset ring-blue-500/25">
                    {roleLabel[p.role]}
                  </span>
                </td>
                <td className="px-2 py-3 text-xs text-slate-300">
                  {p.assignments.map((a) => (
                    <p key={a.id}>
                      {a.location.name}
                      {a.department ? ` › ${a.department.name}` : " (tümü)"}
                    </p>
                  ))}
                </td>
                <td className="px-5 py-3 text-xs text-muted">{p.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
