"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { text, type FormState } from "@/lib/form";
import { locationTypes } from "@/lib/org-labels";
import { getCurrentCompany } from "@/lib/org";
import type { LocationType } from "@/generated/prisma/enums";

// TODO(Chunk 3): restrict to ADMIN once authentication exists.

export async function createLocation(_prev: FormState, form: FormData): Promise<FormState> {
  const name = text(form, "name");
  const code = text(form, "code").toUpperCase();
  const type = text(form, "type") as LocationType;
  const city = text(form, "city") || null;

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Lokasyon adı gerekli.";
  if (!/^[A-Z0-9-]{2,12}$/.test(code)) errors.code = "2–12 karakter: büyük harf, rakam veya tire.";
  if (!locationTypes.includes(type)) errors.type = "Lokasyon türü seçin.";
  if (Object.keys(errors).length) return { ok: false, errors };

  const company = await getCurrentCompany();
  const exists = await db.location.findUnique({ where: { companyId_code: { companyId: company.id, code } } });
  if (exists) return { ok: false, errors: { code: "Bu kod zaten kullanılıyor." } };

  await db.location.create({ data: { companyId: company.id, name, code, type, city } });
  revalidatePath("/lokasyonlar");
  return { ok: true, message: `${name} eklendi.` };
}

export async function createDepartment(_prev: FormState, form: FormData): Promise<FormState> {
  const locationId = text(form, "locationId");
  const name = text(form, "name");
  if (name.length < 2) return { ok: false, errors: { name: "Birim adı gerekli." } };

  const exists = await db.department.findUnique({ where: { locationId_name: { locationId, name } } });
  if (exists) return { ok: false, errors: { name: "Bu birim zaten var." } };

  await db.department.create({ data: { locationId, name } });
  revalidatePath("/lokasyonlar");
  return { ok: true, message: `${name} eklendi.` };
}
