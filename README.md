# Zabandan — زبان‌دان

A free, privacy-first, multilingual language-learning platform. Eight independent language
environments (French, English, Spanish, Istanbul Turkish, Japanese, Arabic, Chinese, Russian),
a Persian-first interface with full English support, installable PWA with offline learning,
adaptive spaced repetition, an automatic error notebook, placement/level tests and internal
certificates.

- **Core platform works without any AI API or paid service** (spec requirement).
- No translator feature, no AI chat, no audio synthesis — by design (see ARCHITECTURE/SECURITY).
- Hard user cap (default 10) to protect free-tier resources.

## Feature summary

| Area | Status |
|---|---|
| 8 language environments, independent data | Done (v1 content: first level per language) |
| Passwordless auth + recovery code | Done |
| Persian (default, RTL) & English UI | Done |
| Lessons with 8 exercise types + auto-correction | Done |
| Vocabulary dictionary + search + favorites | Done |
| Flashcards + adaptive spaced repetition (SM-2) | Done (works offline) |
| Error notebook + targeted practice | Done |
| Placement test + level exam + internal certificate | Done |
| Learning history, weekly/monthly reports, charts | Done |
| PWA (installable, app shell cache) | Done |
| Offline lessons/review + sync queue | Done (v1, see limitations) |
| Admin panel (config, cap, aggregate users, health) | Done (privacy-bounded) |
| Audio (pre-recorded listening exercises) | Not yet — written pronunciation guidance only |

## Languages and honest level coverage (v1)

| Language | Framework | Available now | Declared, not yet built |
|---|---|---|---|
| French | CEFR | A1 | A2, B1, B2 |
| English | CEFR | A1 | A2–C2 |
| Spanish | CEFR | A1 | A2, B1, B2 |
| Turkish (Istanbul) | CEFR | A1 | A2, B1, B2 |
| Japanese | JLPT | N5 | N4, N3, N2 |
| Arabic (MSA) | CEFR-ish | Beginner (A1) | A2, B1, B2 |
| Chinese (Mandarin) | HSK 2.0 | HSK 1 | HSK 2–4 |
| Russian | CEFR | A1 | A2, B1, B2 |

Higher levels are **clearly labelled “in development”** in the UI and are never claimed complete.

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + shadcn/ui
- Prisma ORM + SQLite (single file; migratable to Postgres later)
- Client SPA shell at `/` (all views are internal), APIs under `/api/*`
- next-themes (light/dark/system), Vazirmatn font (self-hosted via next/font)
- Custom service worker (`public/sw.js`) for PWA/offline shell + content cache

## Run locally

```bash
bun install
bun run db:push      # create/sync SQLite db
bun run dev          # http://localhost:3000
```

Environment (`.env`, never committed):

```
DATABASE_URL=file:/path/to/db/custom.db
ADMIN_SETUP_KEY=<random>       # one-time admin bootstrap (POST /api/auth/bootstrap)
SESSION_SECRET=<random>        # reserved for future server-side crypto needs
```

## Project structure

```
prisma/schema.prisma        # data model
db/custom.db                # SQLite database (git-ignored)
src/content/*.ts            # curated content for the 8 languages (versioned in code)
src/lib/content/types.ts    # content contract
src/lib/server/             # auth, srs, api helpers (server-only)
src/lib/                    # i18n, srs (shared), client-api, offline queue, store
src/app/api/                # REST endpoints (auth, progress, review, errors, tests, stats, sync, admin)
src/views/                  # SPA views (welcome, auth, dashboard, lesson player, review, tests, profile, admin)
public/                     # manifest, service worker, icons
scripts/                    # dev-only helpers (Telegram notify, icon generation)
```

See `ARCHITECTURE.md`, `DATABASE.md`, `SECURITY.md`, `DEPLOYMENT.md`, `TESTING.md`, `CHANGELOG.md`
and `PROJECT_STATUS.md` for details.
