// Core domain types for ULUOVA EHS.
// These mirror the planned database entities (Observations, CorrectiveActions, Locations...)
// so the mock data can later be swapped for Prisma queries without touching the UI.

export type RiskLevel = "kritik" | "yuksek" | "orta" | "dusuk";

/** Corrective action lifecycle (Düzeltici Faaliyet). */
export type ActionStatus =
  | "yeni" // Yeni Bildirim — report created
  | "atandi" // Sorumluya Atandı — assigned
  | "islemde" // İşleme Alındı / Devam Ediyor — accepted / in progress
  | "cozuldu" // Çözüldü — resolved by responsible person
  | "onay_bekliyor" // Onay Bekliyor — awaiting EHS verification
  | "revizyon" // Revizyon Gerekli — sent back
  | "kapatildi"; // Kapatıldı — verified and closed

export type LocationType = "merkez" | "maden_ocagi" | "santiye";

export interface Location {
  id: string;
  name: string;
  type: LocationType;
  /** Share of corrective actions verified and closed, 0–100. */
  completionRate: number;
  overdueActions: number;
}

export interface Observation {
  id: string; // e.g. EHS-2026-0048
  title: string;
  location: string;
  department: string;
  risk: RiskLevel;
  status: ActionStatus;
  reportedAt: string; // ISO date
  dueAt?: string; // ISO date
}

export interface Kpi {
  label: string;
  value: number | string;
  tone: "neutral" | "danger" | "warning" | "info" | "success";
  hint?: string;
}

export interface MonthlyPoint {
  month: string;
  reported: number;
  closed: number;
}
