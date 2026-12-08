// Turkish labels for organisation enums. Safe to import from client components.
import type { LocationType, RoleKey } from "@/generated/prisma/enums";

export const locationTypeLabel: Record<LocationType, string> = {
  OFIS: "Genel Müdürlük",
  MERKEZ: "Merkez",
  MADEN_OCAGI: "Maden Ocağı",
  SANTIYE: "Şantiye",
};

export const roleLabel: Record<RoleKey, string> = {
  ADMIN: "Sistem Yöneticisi",
  GENEL_MUDUR: "Genel Müdür",
  CEVRE_MUHENDISI: "Çevre Mühendisi",
  ISG_UZMANI: "İSG Uzmanı",
  SANTIYE_SEFI: "Şantiye / Ocak Şefi",
  MAKINE_IKMAL_SEFI: "Makine İkmal Şefi",
  ATOLYE_SEFI: "Atölye Şefi",
  SORUMLU_MUHENDIS: "Sorumlu Mühendis",
  CALISAN: "Çalışan",
};

export const locationTypes = Object.keys(locationTypeLabel) as LocationType[];
export const roleKeys = Object.keys(roleLabel) as RoleKey[];
