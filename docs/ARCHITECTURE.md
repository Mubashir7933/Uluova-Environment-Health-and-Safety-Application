# ULUOVA EHS — Architecture

## 1. Program flow

```mermaid
flowchart TD
    A[User opens app] --> B{Logged in?}
    B -- No --> L[Login] --> C
    B -- Yes --> C{Role}
    C -->|Çevre Mühendisi / İSG| D1[EHS Engineer dashboard]
    C -->|Şantiye / Makine İkmal / Atölye Şefi| D2[Responsible chief dashboard]
    C -->|Genel Müdür| D3[Management dashboard]
    C -->|Admin| D4[Locations, personnel, routing rules]

    D1 --> R[Create report: photo, location, category, risk score]
    D2 --> R
    R --> N[Routing engine finds responsible people]
    N --> NT[Notify chief + EHS]
    NT --> ACC[Chief: İşleme Al]
    ACC --> WIP[İşlem Devam Ediyor]
    WIP --> RES[Çözüldü + after-photo]
    RES --> V{EHS verifier review}
    V -- Onaylandı --> CL[Kapatıldı + audit trail]
    V -- Revizyon Gerekli --> WIP
    NT -. deadline passed .-> ESC[Escalate to superior / EHS manager / GM]
```

Key rule from the requirements: **Çözüldü ≠ Kapatıldı**. The responsible person can only *resolve*; only an authorised EHS verifier can *close*.

## 2. Organisation hierarchy

```
ULUOVA İNŞAAT A.Ş.
├── Yeniköy Merkez (Main Center): Makine Atölyesi, Elektrik Atölyesi, Depo, Yağhane, Boyahane, Araç Yıkama
├── Taş Ocakları: Üçpinar, İvrindi, Karamanköy + Çayüstü Kırma Eleme Tesisi → Delme Patlatma, Kırma Eleme, Atölye, Yükleme Alanı, Yakıt Alanı
└── Şantiyeler (Construction Projects): Proje A, Proje B, …
```

Locations and departments are data, not code: an admin adds a new quarry without a deploy.
Every table carries `companyId` so SÖZ GRUBU companies can be added later without a migration rewrite.

## 3. Tech stack (decided: Next.js full-stack)

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Next.js (App Router) + TypeScript | One codebase for UI + API (server actions / route handlers) |
| UI | Tailwind CSS, lucide-react icons | Fast to build the dark enterprise UI from the PDF |
| Database | PostgreSQL + Prisma | Relational data (locations → departments → actions), migrations, type-safe queries |
| Auth | Auth.js (credentials now, Microsoft Entra / LDAP later) | Fits company accounts |
| Files | S3-compatible (MinIO on-prem or cloud) | Before/after photos |
| Notifications | DB-backed queue + email (Nodemailer), web push later | Configurable routing |
| Mobile | PWA with offline queue (IndexedDB) | Quarries with poor signal |
| Exports | PDF / Excel | Management reports |

### Options compared

| Option | Advantages | Disadvantages |
|--------|-----------|---------------|
| **Next.js full-stack** ✅ | One language, one repo, one deploy; fastest MVP; easy PWA; huge ecosystem | Backend + frontend coupled; long-running jobs need a separate worker later |
| React + ASP.NET Core | Excellent for enterprise RBAC, strong typing, common in Turkish corporate IT | Two languages and two codebases; slower start |
| React + NestJS | Clean separate API in TypeScript, good module structure | Two projects to deploy, more boilerplate |

## 4. Core entities

Users · Roles · Permissions · Locations · Departments · UserAssignments · Observations ·
CorrectiveActions · ActionUpdates · Attachments · Approvals · Notifications · RoutingRules
