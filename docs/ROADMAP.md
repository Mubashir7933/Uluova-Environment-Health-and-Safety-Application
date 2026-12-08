# ULUOVA EHS — Development roadmap (work chunks)

Each chunk is a shippable slice: it ends with a merged PR, a working demo and nothing half-built.
Chunks 1–5 make up the **MVP** (core reporting + corrective action loop). 6–9 are the expansion phases from the PDF.

| # | Chunk | Delivers | Depends on | Status |
|---|-------|----------|-----------|--------|
| 1 | **UI foundation & dashboard shell** | Next.js + Tailwind setup, dark theme, sidebar navigation, Çevre Mühendisi dashboard with mock data (KPIs, location performance, monthly trend, awaiting verification, recent reports) | — | ✅ done |
| 2 | **Data model & organisation** | PostgreSQL + Prisma schema (Users, Roles, Locations, Departments, UserAssignments), seed data for Merkez / Maden Ocakları / Şantiyeler, admin screens for Lokasyonlar & Personel | 1 | ✅ done |
| 3 | **Auth & RBAC** | Login (Auth.js), roles (Çevre Mühendisi, İSG Uzmanı, Şantiye Şefi, Makine İkmal Şefi, Atölye Şefi, Genel Müdür, Admin), location/department-scoped permissions, middleware guards | 2 | ⏳ next |
| 4 | **Hazard reporting (Tehlike Bildirimi)** | "Yeni Bildirim" form: photo upload (S3/MinIO), location → department picker, category (güvensiz durum / davranış / ramak kala / çevresel uygunsuzluk), severity × probability risk matrix, list & detail pages | 3 | |
| 5 | **Corrective action workflow (DÖF)** | State machine: Yeni → Atandı → İşleme Alındı → Devam Ediyor → Çözüldü → Onay Bekliyor → Kapatıldı / Revizyon. Before/after photos, ActionUpdates, Approvals, full İşlem Geçmişi (audit trail) | 4 | |
| 6 | **Notifications & escalation** | Configurable routing rules per location/department, in-app + email (later push), deadline reminders, overdue escalation to superior / EHS manager / GM | 5 | |
| 7 | **Role dashboards** | Şantiye Şefi, Makine İkmal Şefi / Atölye Şefi and Genel Müdür panels, all built on the same components with filtered data | 5 | |
| 8 | **Inspections, incidents, risk & environment** | Digital checklists/templates, İş Kazası & Ramak Kala investigations, risk assessments, environmental monitoring (toz, gürültü, atık, sızıntı) | 5 | |
| 9 | **Field & industrial modules** | PWA offline reporting for quarries, QR codes on machines/extinguishers/panels, makine güvenliği, çalışma izinleri, eğitim kayıtları, PDF/Excel exports, analytics | 6–8 | |

## Branching & PR flow

- `main` is always deployable. Each chunk gets a branch `feat/<chunk-name>` and one PR.
- PR checklist: `npm run lint`, `npm run build`, screenshots for UI changes, migration notes for DB changes.
