import "server-only";
import { db } from "@/lib/db";

/** Single-company scope for now (ULUOVA). Replaced by the signed-in user's company in Chunk 3. */
export async function getCurrentCompany() {
  const company = await db.company.findUnique({ where: { code: "ULUOVA" } });
  if (!company) throw new Error("Company ULUOVA not found — run `npm run db:seed`.");
  return company;
}

export async function getLocationsWithDepartments() {
  const company = await getCurrentCompany();
  return db.location.findMany({
    where: { companyId: company.id },
    orderBy: [{ type: "asc" }, { name: "asc" }],
    include: {
      departments: { orderBy: { name: "asc" } },
      assignments: {
        where: { departmentId: null },
        include: { user: { select: { fullName: true, title: true } } },
      },
      _count: { select: { assignments: true } },
    },
  });
}

export async function getPersonnel() {
  const company = await getCurrentCompany();
  return db.user.findMany({
    where: { companyId: company.id },
    orderBy: [{ isActive: "desc" }, { fullName: "asc" }],
    include: {
      assignments: {
        include: { location: { select: { name: true } }, department: { select: { name: true } } },
        orderBy: { isPrimary: "desc" },
      },
    },
  });
}

/** Lightweight options for select boxes. */
export async function getLocationOptions() {
  const company = await getCurrentCompany();
  return db.location.findMany({
    where: { companyId: company.id, isActive: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, departments: { select: { id: true, name: true }, orderBy: { name: "asc" } } },
  });
}

export type LocationOption = Awaited<ReturnType<typeof getLocationOptions>>[number];
