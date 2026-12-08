// Seeds ULUOVA's organisational structure (from the requirements PDF) and sample personnel.
// Personnel names are fictional placeholders. Safe to re-run: it wipes and recreates the org data.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, type LocationType, type RoleKey } from "../src/generated/prisma/client";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

const locations: { code: string; name: string; type: LocationType; city?: string; departments: string[] }[] = [
  { code: "GM", name: "Genel Müdürlük", type: "OFIS", city: "Ankara", departments: ["Yönetim", "Çevre ve İSG Birimi", "İnsan Kaynakları"] },
  {
    code: "MRK",
    name: "Merkez Atölyeleri",
    type: "MERKEZ",
    city: "Ankara",
    departments: ["Makine Atölyesi", "Elektrik Atölyesi", "Depo", "Yağhane", "Boyahane", "Araç Yıkama"],
  },
  { code: "OCK-A", name: "Maden Ocağı A", type: "MADEN_OCAGI", departments: ["Kırma Eleme Tesisi", "Atölye", "Yükleme Alanı", "Yakıt Alanı", "Delme Patlatma"] },
  { code: "OCK-B", name: "Maden Ocağı B", type: "MADEN_OCAGI", departments: ["Kırma Eleme Tesisi", "Atölye", "Yükleme Alanı"] },
  { code: "STY-A", name: "Şantiye A", type: "SANTIYE", departments: ["Toprak İşleri", "Beton İşleri", "Köprü İmalatı", "Şantiye Lojistiği"] },
];

type Person = { fullName: string; email: string; role: RoleKey; title: string; at: { loc: string; dept?: string; primary?: boolean }[] };

const people: Person[] = [
  { fullName: "Sistem Yöneticisi", email: "admin@uluova.example", role: "ADMIN", title: "Sistem Yöneticisi", at: [{ loc: "GM", dept: "Yönetim", primary: true }] },
  { fullName: "Kemal Aydın", email: "kemal.aydin@uluova.example", role: "GENEL_MUDUR", title: "Genel Müdür", at: [{ loc: "GM", dept: "Yönetim", primary: true }] },
  { fullName: "Elif Demir", email: "elif.demir@uluova.example", role: "CEVRE_MUHENDISI", title: "Çevre Mühendisi", at: [{ loc: "GM", dept: "Çevre ve İSG Birimi", primary: true }] },
  { fullName: "Murat Kaya", email: "murat.kaya@uluova.example", role: "ISG_UZMANI", title: "İş Güvenliği Uzmanı", at: [{ loc: "GM", dept: "Çevre ve İSG Birimi", primary: true }] },
  { fullName: "Hakan Yıldız", email: "hakan.yildiz@uluova.example", role: "MAKINE_IKMAL_SEFI", title: "Makine İkmal Şefi", at: [{ loc: "MRK", primary: true }] },
  { fullName: "Serkan Öztürk", email: "serkan.ozturk@uluova.example", role: "ATOLYE_SEFI", title: "Makine Atölyesi Şefi", at: [{ loc: "MRK", dept: "Makine Atölyesi", primary: true }] },
  { fullName: "Burak Şahin", email: "burak.sahin@uluova.example", role: "ATOLYE_SEFI", title: "Elektrik Atölyesi Şefi", at: [{ loc: "MRK", dept: "Elektrik Atölyesi", primary: true }] },
  { fullName: "Ahmet Çelik", email: "ahmet.celik@uluova.example", role: "SANTIYE_SEFI", title: "Ocak Şefi", at: [{ loc: "OCK-A", primary: true }] },
  { fullName: "Mehmet Arslan", email: "mehmet.arslan@uluova.example", role: "SANTIYE_SEFI", title: "Ocak Şefi", at: [{ loc: "OCK-B", primary: true }] },
  { fullName: "Zeynep Koç", email: "zeynep.koc@uluova.example", role: "SANTIYE_SEFI", title: "Şantiye Şefi", at: [{ loc: "STY-A", primary: true }] },
  { fullName: "Emre Aksoy", email: "emre.aksoy@uluova.example", role: "SORUMLU_MUHENDIS", title: "Saha Mühendisi", at: [{ loc: "STY-A", dept: "Köprü İmalatı", primary: true }] },
];

async function main() {
  await db.$transaction([db.userAssignment.deleteMany(), db.user.deleteMany(), db.department.deleteMany(), db.location.deleteMany(), db.company.deleteMany()]);

  const company = await db.company.create({ data: { name: "ULUOVA İnşaat A.Ş.", code: "ULUOVA" } });

  const locByCode = new Map<string, { id: string; depts: Map<string, string> }>();
  for (const l of locations) {
    const loc = await db.location.create({
      data: {
        companyId: company.id,
        code: l.code,
        name: l.name,
        type: l.type,
        city: l.city,
        departments: { create: l.departments.map((name) => ({ name })) },
      },
      include: { departments: true },
    });
    locByCode.set(l.code, { id: loc.id, depts: new Map(loc.departments.map((d) => [d.name, d.id])) });
  }

  for (const p of people) {
    await db.user.create({
      data: {
        companyId: company.id,
        fullName: p.fullName,
        email: p.email,
        role: p.role,
        title: p.title,
        assignments: {
          create: p.at.map((a) => {
            const loc = locByCode.get(a.loc)!;
            const departmentId = a.dept ? loc.depts.get(a.dept) : undefined;
            if (a.dept && !departmentId) throw new Error(`Unknown department ${a.dept} in ${a.loc}`);
            return { locationId: loc.id, departmentId, isPrimary: a.primary ?? false };
          }),
        },
      },
    });
  }

  const [l, d, u] = await Promise.all([db.location.count(), db.department.count(), db.user.count()]);
  console.log(`Seeded ${company.name}: ${l} locations, ${d} departments, ${u} users`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
