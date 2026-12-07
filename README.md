# ULUOVA EHS

**Çevre, İş Sağlığı ve Güvenliği Yönetim Sistemi** — Environment, Health & Safety management platform for ULUOVA İnşaat A.Ş. (main center workshops, quarries and construction sites).

Engineers report hazards with photos, the system routes them to the responsible chief (Şantiye Şefi, Makine İkmal Şefi, Atölye Şefi), the chief resolves and uploads evidence, and the EHS engineer verifies and closes. *Çözüldü ≠ Kapatıldı.*

## Current status — Chunk 1

Dashboard shell for the **Çevre Mühendisi** role, with sample data:

- KPI cards: Toplam Bildirim, Yüksek Risk, İşlem Bekleyen, Onay Bekleyen
- Monthly reported vs closed trend
- Location performance (verified completion rate)
- Awaiting verification list
- Recent reports table
- Sidebar with every planned module (disabled until its chunk ships)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project layout

```
src/
  app/                  routes (App Router)
  components/
    layout/             Sidebar, Topbar
    dashboard/          KpiCard, LocationPerformance, MonthlyTrendChart, AwaitingVerification, RecentObservations
    ui/                 Card, Risk/Status badges
  lib/                  domain types, labels, mock data
docs/
  ROADMAP.md            the 9 work chunks
  ARCHITECTURE.md       flowchart, org hierarchy, tech stack decision
```

See [docs/ROADMAP.md](docs/ROADMAP.md) and [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).
