"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { text, type FormState } from "@/lib/form";
import { roleKeys } from "@/lib/org-labels";
import { getCurrentCompany } from "@/lib/org";
import type { RoleKey } from "@/generated/prisma/enums";

// TODO(Chunk 3): restrict to ADMIN once authentication exists.

export async function createPerson(_prev: FormState, form: FormData): Promise<FormState> {
  const fullName = text(form, "fullName");
  const email = text(form, "email").toLowerCase();
  const title = text(form, "title") || null;
  const phone = text(form, "phone") || null;
  const role = text(form, "role") as RoleKey;
  const locationId = text(form, "locationId");
  const departmentId = text(form, "departmentId") || null;

  const errors: Record<string, string> = {};
  if (fullName.length < 3) errors.fullName = "Ad soyad gerekli.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Geçerli bir e-posta girin.";
  if (!roleKeys.includes(role)) errors.role = "Rol seçin.";
  if (!locationId) errors.locationId = "Sorumlu olduğu lokasyonu seçin.";
  if (Object.keys(errors).length) return { ok: false, errors };

  if (await db.user.findUnique({ where: { email } })) {
    return { ok: false, errors: { email: "Bu e-posta ile kayıtlı personel var." } };
  }

  if (departmentId) {
    const dept = await db.department.findUnique({ where: { id: departmentId }, select: { locationId: true } });
    if (dept?.locationId !== locationId) return { ok: false, errors: { departmentId: "Birim bu lokasyona ait değil." } };
  }

  const company = await getCurrentCompany();
  await db.user.create({
    data: {
      companyId: company.id,
      fullName,
      email,
      title,
      phone,
      role,
      assignments: { create: { locationId, departmentId, isPrimary: true } },
    },
  });

  revalidatePath("/personel");
  revalidatePath("/lokasyonlar");
  return { ok: true, message: `${fullName} eklendi.` };
}
