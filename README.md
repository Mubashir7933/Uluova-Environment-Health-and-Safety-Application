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

Requires Node.js 20+ and PostgreSQL 15+ running on `localhost:5432`.

```bash
cp .env.example .env        # then put your PostgreSQL password in DATABASE_URL
npm install                 # also generates the Prisma client
npm run db:migrate          # creates the uluova_ehs database and tables
npm run db:seed             # ULUOVA locations, departments and sample personnel
npm run dev
```

Open http://localhost:3000.

| Script | What it does |
|--------|--------------|
| `npm run db:migrate` | Apply schema changes (creates a new migration when `prisma/schema.prisma` changes) |
| `npm run db:seed` | Wipe and re-create the organisation data |
| `npm run db:studio` | Browse the database in Prisma Studio |
| `npm run db:reset` | Drop everything, re-run migrations and seed |

> Windows with a Turkish system locale: the PostgreSQL installer fails at `initdb` because the locale name "Turkish_Türkiye" has non-ASCII characters. Install with `--locale tr-TR`.

## Chunk 2 — database & organisation

- PostgreSQL + Prisma 7 (`prisma/schema.prisma`): Company, Location, Department, User, UserAssignment
- Seed: Genel Müdürlük, Yeniköy Merkez (6 workshops), Üçpinar / İvrindi / Karamanköy Taş Ocakları, Çayüstü Kırma Eleme Tesisi, Şantiye A (placeholder), 13 sample people (fictional names)
- **Lokasyonlar** page: every location with its departments and responsible chief; add a location or department
- **Personel** page: staff with role and area of responsibility; add a person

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
