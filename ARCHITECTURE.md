# ARCHITECTURE

## Overview

Zabandan is a single-route SPA (the sandbox preview exposes only `/`) backed by Next.js API
routes. All user-facing views are client components driven by a zustand store; the server owns
the database and is the source of truth for progress.

```
Browser (SPA views, offline cache, op queue)
   │  fetch (same-origin, relative paths)
   ▼
Next.js API routes (/api/*)  ──  Prisma  ──  SQLite (db/custom.db)
        │
        └─ curated content (src/content/*.ts) is compiled into the app,
           served read-only via /api/content/[code] and cached by the service worker
```

## Frontend

- `src/views/AppRoot.tsx` — boot sequence: cached UI prefs → `GET /api/auth/session` →
  route to welcome / onboarding / dashboard. Also: online/offline indicator, install prompt,
  service-worker registration, background flush of the offline op queue.
- Views: Welcome, Auth (register/recover/one-time code), Onboarding, Dashboard, LanguageHome
  (7 tabs), LessonPlayer, ReviewSession, TestRunner, ErrorPractice, ProfileView, AdminView.
- State: zustand (`src/lib/store.ts`). Server data via thin typed client (`src/lib/client-api.ts`).
- i18n: `src/lib/i18n.ts` — fa (default, RTL) and en dictionaries; `dir` is applied on `<html>`.
  Target-language text direction/fonts are applied per language (`font-ja`, `font-zh`, `font-ar`).
- Theme: next-themes (light/dark/system) with a cream/navy/sage palette; text size is a
  document-level attribute (`data-text-size`) scaling the root font size.
- No lesson-completion percentages or step counters are shown during lessons (spec 18);
  a calm per-module overview exists only on the curriculum page.

## Learning engine

- Content contract: `src/lib/content/types.ts` (lessons, elements, 9 exercise kinds, vocab,
  dialogues, culture notes, placement + level exams). Content is hand-authored in code so it is
  reviewable and versioned with the app.
- Exercise grading: `checkAnswer` (src/content/index.ts) normalizes answers (trim/case/punctuation,
  Arabic diacritics-insensitive) and supports accepted-variant lists. `open_writing` tasks are
  self-assessed against explicit criteria (spec 9 honesty rule).
- Spaced repetition: SM-2 variant (`src/lib/srs.ts`, shared client/server). Grades 0–3
  (Again/Hard/Good/Easy), easiness ≥ 1.3, relearn step 10 min, interval cap 365 days.
- Error notebook: every wrong objective answer in a lesson upserts an ErrorNote (per
  user+exercise) with next review in 24 h; repeated misses push review further (2–7 days).
- Tests: placement (6 gate items) marks `placementDone`; level exams grade per-section and at
  ≥ passPercent issue an internal Certificate with a unique serial (`ZBD-<LANG>-<LEVEL>-<hex>`).

## Offline & sync (spec 25)

- Service worker: app-shell precache (`/`, manifest, icons), cache-first for `/api/content/*`,
  network-only for all other APIs (server stays truth; no stale progress).
- localStorage mirrors: content (`zbd_content_<lang>`), progress snapshot, card states
  (`zbd_cards_<lang>`), UI prefs.
- Op queue (`zbd_ops_queue`): lesson progress, exercise attempts, review grades, favorite and
  review toggles are queued when offline and replayed via `POST /api/sync` when connectivity
  returns. Merges are additive (they never delete valid progress); no destructive conflict
  exists in v1, so no user prompts are needed. The queue is bounded (500 ops).
- Honest limitation: content of a language must be opened once online before it is available
  offline ("Download for offline" buttons appear after first visit; caching is automatic).

## Admin

- Role check (`user.role === "ADMIN"`) on `/api/admin/*`. Bootstrap via `POST /api/auth/bootstrap`
  with `ADMIN_SETUP_KEY` from the server environment (never in code/repo).
- Admin endpoints expose only: config (brand, registration toggle, user cap), aggregate user
  list (username/status/role/join date), health. **No private learning data crosses this
  boundary** (spec 24).

## Dependencies policy

No AI SDK is used by the application runtime. `z-ai-web-dev-sdk` exists in package.json from the
scaffold but is unused by the platform. Scripts that contact Telegram are dev-only tooling
(`scripts/telegram-notify.mjs`) and are not part of the website.
