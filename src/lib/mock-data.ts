// Illustrative sample data only — not real ULUOVA statistics.
// Replace with database queries once the Prisma layer (Chunk 2) is in place.
import type { Kpi, Location, MonthlyPoint, Observation } from "./types";

export const engineerKpis: Kpi[] = [
  { label: "Toplam Bildirim", value: 48, tone: "neutral", hint: "Bu ay" },
  { label: "Yüksek Risk", value: 8, tone: "danger", hint: "Kritik + yüksek" },
  { label: "İşlem Bekleyen", value: 14, tone: "warning", hint: "Sorumluda" },
  { label: "Onay Bekleyen", value: 6, tone: "info", hint: "Doğrulama gerekli" },
];

export const locations: Location[] = [
  { id: "ynk", name: "Yeniköy Merkez", type: "merkez", completionRate: 84, overdueActions: 3 },
  { id: "ucp", name: "Üçpinar Taş Ocağı", type: "tas_ocagi", completionRate: 68, overdueActions: 2 },
  { id: "cay", name: "Çayüstü Kırma Eleme Tesisi", type: "tas_ocagi", completionRate: 92, overdueActions: 1 },
  { id: "ivr", name: "İvrindi Taş Ocağı", type: "tas_ocagi", completionRate: 76, overdueActions: 2 },
  { id: "krm", name: "Karamanköy Taş Ocağı", type: "tas_ocagi", completionRate: 58, overdueActions: 3 },
];

export const awaitingVerification: Observation[] = [
  {
    id: "EHS-2026-0048",
    title: "Hidrolik yağ sızıntısı",
    location: "Yeniköy Merkez",
    department: "Makine Atölyesi",
    risk: "yuksek",
    status: "onay_bekliyor",
    reportedAt: "2026-12-04",
    dueAt: "2026-12-05",
  },
  {
    id: "EHS-2026-0046",
    title: "Atık yağ depolama uygunsuzluğu",
    location: "Yeniköy Merkez",
    department: "Yağhane",
    risk: "orta",
    status: "onay_bekliyor",
    reportedAt: "2026-12-03",
    dueAt: "2026-12-08",
  },
  {
    id: "EHS-2026-0045",
    title: "Toz kontrol sistemi arızası",
    location: "Çayüstü Kırma Eleme Tesisi",
    department: "Kırma Eleme Tesisi",
    risk: "yuksek",
    status: "onay_bekliyor",
    reportedAt: "2026-12-02",
    dueAt: "2026-12-05",
  },
];

export const recentObservations: Observation[] = [
  {
    id: "EHS-2026-0052",
    title: "Elektrik kablosu izolasyon hasarı",
    location: "Yeniköy Merkez",
    department: "Elektrik Atölyesi",
    risk: "kritik",
    status: "yeni",
    reportedAt: "2026-12-07",
  },
  {
    id: "EHS-2026-0051",
    title: "Aşırı toz emisyonu",
    location: "İvrindi Taş Ocağı",
    department: "Yükleme Alanı",
    risk: "yuksek",
    status: "islemde",
    reportedAt: "2026-12-06",
  },
  {
    id: "EHS-2026-0050",
    title: "Eksik yangın söndürücü",
    location: "Yeniköy Merkez",
    department: "Boyahane",
    risk: "orta",
    status: "kapatildi",
    reportedAt: "2026-12-05",
  },
  {
    id: "EHS-2026-0049",
    title: "KKD kullanılmıyor (baret)",
    location: "Şantiye A",
    department: "Beton İşleri",
    risk: "orta",
    status: "revizyon",
    reportedAt: "2026-12-05",
  },
];

export const monthlyTrend: MonthlyPoint[] = [
  { month: "Tem", reported: 21, closed: 15 },
  { month: "Ağu", reported: 32, closed: 24 },
  { month: "Eyl", reported: 27, closed: 23 },
  { month: "Eki", reported: 36, closed: 30 },
  { month: "Kas", reported: 40, closed: 36 },
];
