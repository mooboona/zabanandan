# DEPLOYMENT — Zabandan (زبان‌دان)

Status: **LIVE demo on GitHub Pages** (static export, demo mode) + full-stack path documented below.
Live URL: https://mooboona.github.io/zabanandan/

---

## 1. Current deployment (GitHub Pages demo)

The Pages deployment is a **static export in demo mode**: all content (8 languages ×
A1..C2 = 1440 lessons, vocab, dialogues, culture, exams) works; server APIs are replaced
by the demo/offline layer (`src/lib/demo.ts`, `src/lib/offline.ts`, service worker `public/sw.js`).

### Pipeline

1. Build:
   ```bash
   bun scripts/build-static.sh
   ```
   What it does: temporarily stashes `src/app/api` (route handlers cannot be statically
   exported), sets `STATIC_EXPORT=1 NEXT_PUBLIC_DEMO=1 PAGES_BASE_PATH=/zabanandan`,
   runs `next build`, syncs `.next-export` → `out/`, restores API routes on exit (trap).
   `.nojekyll` ships from `public/` so every export contains it (critical: without it,
   Jekyll strips `_next/*` assets and the site renders unstyled/broken).

2. Deploy: from `out/`, commit everything to the `gh-pages` branch and push
   (`git init` inside `out/` if its `.git` was lost — known sandbox artifact).

3. Verify (mandatory before reporting done):
   - `git ls-remote origin | rg gh-pages` shows the new SHA;
   - fetch the live `index.html`, extract a `_next/static/chunks/*.js` URL, fetch it and
     confirm it contains the newest content ids / strings (propagation can take minutes).

### Content freshness rule

Every content change must end with: validator 8/8 → build → Pages deploy → live-chunk
verification → Telegram report. The `gh-pages` branch is deploy-only; `main` is source of truth.

---

## 2. Full-stack production path (documented decision)

The app is a normal Next.js 16 App Router project with API routes and Prisma (SQLite).
When the owner wants accounts/progress/sync on the public site (not just the demo):

- **Option A — Vercel + hosted DB**: deploy repo as-is; replace SQLite with Postgres
  (Neon/Supabase) by switching `prisma/schema.prisma` provider + `DATABASE_URL`.
  Required env: `DATABASE_URL`, `SESSION_SECRET`, `ADMIN_SETUP_KEY`.
- **Option B — self-host (VPS)**: `bun run build` + `bun run start` behind Caddy/Nginx;
  mount a persistent volume for the SQLite file (`db/custom.db`); same env vars.
- NextAuth/session layer uses bearer tokens persisted in `Session` table — no cookies
  domain constraint, works behind any reverse proxy.

**Decision (for now):** Pages demo remains the public deployment; production stays a
documented one-command away. Per spec 30/30B, the final deployment report is delivered
to the owner via Telegram at each verified milestone (create → E2E → debug → push →
Pages → Telegram loop).

---

## 3. Environment variables (never committed)

| Var | Purpose |
|---|---|
| `DATABASE_URL` | `file:/…/db/custom.db` (SQLite) |
| `SESSION_SECRET` | session token signing |
| `ADMIN_SETUP_KEY` | one-time `/api/auth/bootstrap` (recreates owner accounts after sandbox DB wipes) |
| `GITHUB_TOKEN` | push auth for deploy automation (gitignored, supplied by environment) |
| `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` | milestone reports via `scripts/telegram-send.mjs` |

---

## 4. Post-deploy health checklist

1. `bun scripts/api-checkup.ts` → 47/47 PASS (full-stack mode only).
2. `bun scripts/validate-content.ts` → 8×OK, 0 warnings.
3. Live site: lessons open, grading works («درست!»), progress persists (demo mode:
   localStorage/SW), review queue («مرور کن») works.
4. Mobile viewport + sticky footer intact; safe-area respected.
