import type { ActionStatus, RiskLevel } from "./types";

export const riskLabel: Record<RiskLevel, string> = {
  kritik: "Kritik",
  yuksek: "Yüksek",
  orta: "Orta",
  dusuk: "Düşük",
};

export const statusLabel: Record<ActionStatus, string> = {
  yeni: "Yeni bildirim",
  atandi: "Atandı",
  islemde: "İşlemde",
  cozuldu: "Çözüldü",
  onay_bekliyor: "Onay bekliyor",
  revizyon: "Revizyon gerekli",
  kapatildi: "Kapatıldı",
};

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y}`;
}
