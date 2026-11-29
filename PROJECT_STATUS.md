# PROJECT_STATUS.md — Zabandan (زبان‌دان)

> Multilingual language-learning platform — master spec: `upload/Pasted Content_1795898072875.txt`
> This file is the source of truth for development continuity (spec section 33).
> Persian summary for the owner is at the bottom. Secrets are NEVER recorded here.

---

## Summary in Persian (خلاصه برای مالک)

وضعیت نهایی این مرحله: موج ۱ سطح B1 کامل شد (فرانسه + انگلیسی) — فرانسه و انگلیسی الان ۹۰ درس دارند (A1+A2+B1)، مجموع کل ۸ زبان ۵۴۰ درس است. موج دوم B1 (اسپانیایی + ترکی) در جریان است. سطح‌های B2 به بالا صادقانه «در حال ساخت»‌اند.

---

## Current Phase

B1 WAVE 1 COMPLETE (fr+en): 30 lessons + 90 vocab + 2 dialogues + 2 culture + B1 exam each, wired additively (A1/A2 byte-untouched), fr/en now 90 lessons each (8 langs total 540). Validated 8/8, tsc+eslint clean, api-checkup 47/47 (fr/en expectations → 90), browser E2E PASS (full en-b1 walk + fr surface check), committed 86920cd, pushed main, Pages rebuilt + live-verified (B1 chunks in deployed bundle). NEXT: B1 wave 2 (es+tr), then waves 3-4 (ja+ar, zh+ru).

## Completed

- [x] Spec analysis; credentials stored ONLY in `.env` (never in source/git/logs).
- [x] Telegram delivery TESTED (HTTP 200 ok:true); GitHub token verified (`token` scheme); private repo `github.com/mooboona/zabanandan` created.
- [x] Reporting limitation honestly disclosed: environment scheduler caps at ~3 runs/day, NOT hourly (owner informed). Fallback: this file + report on resume.
- [x] Prisma/SQLite schema: User, Session, UserLanguage, LessonProgress, ExerciseAttempt, ErrorNote, VocabCard, TestAttempt, Certificate, ActivityEvent, AdminConfig. (No Lesson/Exercise tables by design — content ships in code.)
- [x] Auth (spec 22/23): passwordless register, scrypt-hashed recovery code, 60-day sessions, registration cap (userCap=10) + admin toggle.
- [x] Dual-mode session auth (fix 1): token returned by register/recover/bootstrap, kept in localStorage, sent as `Authorization: Bearer`; cookie kept as fallback. Root cause: preview iframe blocks third-party cookies.
- [x] Service worker v2 (fix 2, 2026-11-29): v1 used cache-first for navigations → stale old app code kept serving after deploys (owner-visible bug #2). Now: network-first navigations, cache-first only for content-hashed `/_next/static` + `/icons`, versioned caches purged on activate, SKIP_WAITING handler. Verified by poisoning the cache and confirming fresh HTML served.
- [x] Global 401 handler (fix 3): protected-call 401 → clear token + Persian "نشست منقضی شد" toast + back to welcome (no more generic error). Offline sync queue now also carries the Bearer token.
- [x] Content EXPANDED to 240 lessons (spec-miscount corrected honestly: was 69, previously misreported as 240): 8 languages × 30 A1 lessons, 7 new modules each (family, home, food, shopping, weather, past, plans), ~850 new vocab, ~700 new exercises, all `promptFa`/`explanationFa` in Persian. Validator: `bun scripts/validate-content.ts` — all 8 OK; tsc clean for src/.
- [x] Browser end-to-end verification round 2: fresh register → enroll → new-module lesson open → exercises graded → lesson COMPLETED in DB + 6 SRS cards → zero unexpected 4xx/5xx.
- [x] Test users cleaned up afterwards (owner accounts `mobi`, `sara_test` untouched).
- [x] Progress persistence verified end-to-end (owner request): register → enroll fr → complete lesson 1 in browser → DB rows confirmed (LessonProgress COMPLETED score 100, 3 VocabCards due, LESSON_COMPLETED event, 3 ExerciseAttempts) → reload → lesson card shows check + «مرور درس» + progress 1/30. Session survives reload.
- [x] SRS verified end-to-end: reviewed 3 cards with Good/Easy/Hard → DB shows SM-2 exactly (ef 2.50/2.60/2.36, iv 1d/1d/12h), REVIEW_DONE events logged, dashboard due count drops to 0.
- [x] Placement test verified end-to-end in browser (6 items, 83% passed) → TestAttempt row + placementDone=true.
- [x] A1 level exam certificate issuance verified (API, same TestRunner): 90% → serial ZBD-FR-A1-58DD99.
- [x] Fix 4 (2026-11-29): ExerciseCard in LessonPlayer had no `key` → component state (checked/choice) leaked from exercise N to N+1: next exercise appeared pre-answered and unanswerable. Added `key={exercise.id}` (TestRunner already had it). Verified in browser: exercise 2 renders fresh.
- [x] Fix 5 (2026-11-29): SW v2 cached Turbopack DEV chunks (stable URLs, changing content) cache-first → stale app code after reloads for SW-controlled clients. SW v3: cache-first ONLY for genuinely immutable URLs (hashed prod `/_next/static` names, `/media/`, `/icons/`); dev chunks (`._.js`) and everything else network-first. Caches bumped to -v3 (purged on activate). Root-caused via live browser (old bundle kept running after edits).
- [x] Fix 6 (2026-11-29): dashboard streak was a hardcoded static line. Now real: server computes consecutive LOCAL calendar days from ActivityEvents using the client's tz offset (`?tz=` — Tehran +3:30 verified: same session counts 1 day in Tehran, 2 on UTC calendar — both honest). Flame icon + «زنجیره‌ی یادگیری: N روز».
- [x] Fix 7 (2026-11-29): PWA install banner re-appeared after every reload. Dismissal (بعداً/بستن) now remembered 3 days in localStorage. Verified: close → timestamp stored → reload → banner stays hidden.
- [x] Fix 8 (2026-11-29, owner-requested full checkup): PWA install banner (`fixed bottom-4`) covered the lesson player's قبلی/ادامه buttons — browser reproduced (click rejected: "covered by div.fixed.bottom-4"). Banner moved from fixed overlay to an in-flow flex child between `<main>` and `<footer>` (mx-4 / sm:ms-auto). Re-verified in browser: banner visible AND lesson nav clickable on desktop + mobile (390×844) screenshots. Overlap bug class eliminated.
- [x] Full checkup (2026-11-29, owner request «چکاپ کامل»): content validator 8/8 OK (240 lessons); tsc + eslint clean; DB state sane; API script `scripts/api-checkup.ts` 47/47 PASS (auth incl. invalid-token/boot patterns, enroll + duplicates + unknown lang, content ×8, progress write/read, DB rows, SRS due/grade/SM-2, stats, placement + placementDone, A1 cert serial, certificates list, vocab favorite, exercise attempt + error note, unknown-exercise 404, admin guards 403, logout + token death, cascade cleanup); browser E2E from fresh account: register → recovery code → dashboard → add English → course env (30 lessons, 7 tabs) → lesson 1 starts correctly (explain/tip steps render Persian) → 3 exercises «درست!» → completion summary + next-lesson suggestion → completed state in list → RELOAD → session + COMPLETED + «مرور کن (5)» persist → SRS review UI (flip + 4 grades, count 5→4) → dictionary/errors/tests/culture/report tabs all render (report chart axis labels are by-design, not data leak).
- [x] Pronunciation audio (2026-11-29, owner request): `/api/tts?lang&text` (authenticated, validated, content-addressed disk cache in `db/tts-cache/`) using z-ai-web-dev-sdk TTS (backend only). VERIFIED: all 8 languages return valid 24 kHz WAV (RIFF checked, sane durations 0.6–3.2 s); mp3 rejected by live API (error 1214) → wav only, documented; cache hit ~15 ms vs ~1 s synth; 401/400 guards; second identical request never re-synthesizes. Voices per language (en=jam, fr/ar/ru=kazi, es/tr=douji, ja/zh=tongtong). SpeakButton (blob cache, busy/playing states, throttled failure toast, stopPropagation) integrated in: lesson explain examples, dialogue lines, pronunciation items, review flashcard front, dictionary rows + detail dialog. SW v4: `/api/tts` cache-first (immutable URLs) → offline replay after first listen. Fixed during testing: (9) mixed-text lines like «know → «ناو»» sent whole to TTS — arrow-suffix stripped client-side, verified `text=know` over the wire; (10) ReviewSession raw fetch without Bearer → review queue falsely empty in cookie-blocked preview — now via api client; (11) SPA view swaps kept stale scroll → content hidden behind sticky header — scroll reset on view change; header MicOff icon (no-audio era) replaced with Type, pronunciation notice text updated honestly.

- [x] A2 wave 1 (2026-11-30, owner directive «فقط و فقط سطح A2 را دوتا دوتا زبان بساز» in smaller steps): `src/content/en-a2.ts` + `src/content/fr-a2.ts` authored in small incremental batches (2 parallel subagents, 11 batches each, ~3000 lines per file), then merged into en.ts/fr.ts via additive spreads ONLY (A1 arrays byte-untouched). Per language: 30 lessons (10 modules: review/orientation, past continuous/passé composé avoir+être+imparfait, futures, comparatives, object pronouns/futur simple, modals, travel, health, invitations+emails capstone), 90 vocab, 2 structured dialogues (hotel/doctor), 2 culture notes, A2 level exam (4 sections, pass 70%). Placement noteFa updated honestly (A1+A2 active). UI: module level-badge already existed; «در حال ساخت» now lists B1–C2 only. Validator 8/8 OK (fr 60 lessons/286 vocab/255 ex; en 60/294/240); tsc + eslint clean; api-checkup updated (fr/en expect 60) → 47/47 PASS. Browser E2E (fresh account a2wave_check, later deleted): A2 modules render, lesson en-a2-m0-l0 started → 4 exercises (fill, MCQ, word_order, translation) → completion summary → RELOAD persists (1/60, مرور کن 9, سطح A1,A2) → DB rows verified (LessonProgress COMPLETED en-a2-m0-l0, 9 VocabCards, 3 ExerciseAttempts, 1 ActivityEvent) → tests tab shows A2 exam. TTS speaker verified inside A2 lesson (200 + blob playback).
- [x] Fix 12 (2026-11-30, found during A2 E2E): word_order exercises were UNANSWERABLE everywhere — `canCheck` for word_order fell to the default `value.trim()` branch but word_order uses `tiles` state, so «بررسی» stayed disabled forever (lessons, level exams AND error practice share ExerciseCard). Fix: `tiles.length === exercise.words.length`. Browser re-verified: tiles placed → button enabled → graded. Test account cleaned after E2E (mobi/sara_test kept).
- [x] GitHub Pages demo mode (2026-11-30, owner request «روی گیتهاب پیج سایت رو بالا بیار»): Pages is static-only (no server/DB possible), so an HONEST demo backend (`src/lib/demo.ts`) was added, activated only in the export build (`NEXT_PUBLIC_DEMO=1`, `scripts/build-static.sh` stashes `src/app/api` for the build and restores it, isolated distDir, basePath /zabanandan). Same response shapes as the real API; localStorage persistence; SM-2 via the shared `@/lib/srs`; grading via the shared content `checkAnswer`; placement/exams/certificates (serial ZBD-XX-LVL-HEX) replicated; TTS fallback honestly 503 (device Web Speech voices still work — they need no server). Honest demo banner (fa/en i18n) discloses local-only storage + audio limits; SW registration skipped in demo. Browser E2E of the exported build served at /zabanandan/ (Pages-like layout): register → recovery code → enroll en → A2 modules → lesson complete → RELOAD persists (مرور کن 9, completed state).
- [x] Fix 13 (2026-11-30, found during demo E2E): `offline.loadContent` did a raw un-authenticated fetch → blank course home in cookie-blocked and static-demo environments. Now goes through the api client (mirrors fix 10). `flushQueue` no-ops in demo (nothing to sync).
- [x] Fix 14 (2026-11-30, found during demo E2E): typed answers ending with a SEPARATE punctuation tile («yesterday» + «.») graded FALSE — shared `norm()` stripped the trailing dot but left the trailing space. Added `.trim()`; unit-verified spaced/plain/wrong forms; demo browser re-verified «درست!». Affects lessons, exams, error practice in BOTH server and demo (shared grader).
- [x] A2 wave 2 (2026-11-30, «don't stop until complete»): `src/content/es-a2.ts` + `src/content/tr-a2.ts` via 2 parallel subagents (small-batch Write+append), wired into es.ts/tr.ts additively (A1 untouched). Per language: 30 lessons (m0 review; es: perfecto/indefinido/futuro/comparativos/object pronouns/travel/health/invitations/writing capstone; tr: -di/-miş/-ecek/comparison/-Abilmek+-mAlI/travel/health/invitations/writing capstone), 90 vocab, dialogues es-dlg-04 «در پذیرش هتل» + es-dlg-05 «در مطب پزشک», tr-dlg-04 «در هتل» + tr-dlg-05 «در مطب پزشک», 2 culture notes each, A2 exam (pass 70). Honest placement notes (A1+A2 active). Validator 8/8 (es 303 vocab/265 ex; tr 301/239); tsc src + eslint clean; api-checkup es/tr→60 → 47/47 PASS. Browser E2E (fresh account a2wave2_check, deleted after; mobi/sara_test kept): es-a2-m0-l0 full flow — MCQ «El café está caliente» درست!, word_order tiles→بررسی enabled (fix-12 regression PASS) «¿Dónde está el café?» درست!, translation درست! → completion summary → RELOAD persists (مرور کن 3) → tests tab lists A2 exam → DB rows (LessonProgress COMPLETED, 3 VocabCards, 3 ExerciseAttempts, LESSON_COMPLETED event). tr course: 10 A2 modules + honest noteFa verified. NO new real bugs. Pushed bfd73f5 (main); Pages rebuilt + gh-pages fdac300 + live check: new build id served, live smoke test (register→enroll es→A2 modules visible, demo banner intact). NOTE: an apparent missing-bracket IPA bug in es-a2 was investigated and turned out to be a terminal-display artifact (literal «[m» stripped in tool output); file content was always correct — verified via codepoints.
- [x] A2 wave 3 (2026-11-30): ja-a2.ts + ar-a2.ts completed from interrupted-subagent breakpoints (191KB/55KB partials inspected via markers + tsc errors, then two completer subagents finished lessons/dialogues/culture/exams and wired ja.ts/ar.ts additively incl. A2 available flag). Structural check 26/26 (60 lessons each, 90 unique A2 exercises, dlg-04/05, cul-01/02, exams pass 70); tsc 0 src errors; eslint clean; api-checkup ja/ar→60 47/47. Browser E2E: ja-a2-m0-l0 walk (fill_blank のみます → درست!, particle MCQ へ → درست!, open writing) → reload persists (تمرین دوباره + مرور کن 3) → tests tab lists A1 (JLPT N5) + A2 exams; ar course: 10 A2 modules, honest noteFa («مسیرهای A1 و A2 عربی فعال‌اند… MSA»), lesson renders RTL-safe; DB rows verified; w3_check deleted (mobi/sara_test kept). INCIDENT: sandbox reset (09:34 UTC) wiped .env (only DATABASE_URL survived), db/, db/tts-cache, and diverged local git lineage to an orphaned old-snapshot branch. Recovery: .env fully restored from /tmp/my-project/.env snapshot (2026-11-28 20:44, all 6 keys verified), dev server restarted, mobi re-bootstrapped as ADMIN + sara_test re-registered (new recovery codes Telegram-delivered, /tmp copy removed), api-checkup 47/47 re-verified, GitHub token re-verified. Git lineage repaired: reset --hard origin/main (baa4488 incl. b802eef) + re-apply wave-3 blobs from local backup branch (dcc9b83). Recurring DB backups scheduled (cron 554789, ~3/day per scheduler cap) + manual backup db/backups/custom-20261129-101846.db. tmp scripts purged from repo (had been committed accidentally via git add -A in baa4488). Pushed dcc9b83; Pages rebuilt → gh-pages e3d3acd; live verified (new build id served).
- [x] A2 wave 4 (2026-11-30, final wave): zh-a2.ts (HSK2 naming per zh.ts HSK1 convention; honest note «واژگان از فهرست‌های رسمی HSK — بیش از آن ادعا نمی‌کنیم»)+ ru-a2.ts via 2 subagents (zh completed from partial + parent-side wiring-gap repair: modules spread/exam/available-flag verified; ru completed cleanly incl. self-check). Structural 22/22; tsc 0 src errors; eslint clean; api-checkup zh/ru→60 47/47. Browser E2E: zh-a2-m1-l1 walk (fill 买了 درست!, MCQ misread by test-user — grader correct, word_order) + completion + exams listed (HSK1+HSK2); ru modules surface-checked; DB rows verified; test accounts cleaned. REAL BUGS FOUND & FIXED: **Fix 15** — word_order grading whitespace-sensitive: CJK answers (no spaces) vs tile-join (spaces) always FALSE; grader now whitespace-insensitive on both sides; regression 279/279 across 8 languages. **Fix 16** — fresh error-notes scheduled +24h → error-practice queue empty immediately after a miss; fresh misses now due immediately (forward scheduling stays in /api/errors/grade). Both verified via API E2E (server grader + due queue) and shipped to Pages. Pushed 1e584df; gh-pages 380f655; live verified (chunk 58c60a5fa6b544da served, 200).

- [x] B1 wave 1 (2026-11-30, «ادامه بده و متوقف نشو»): src/content/fr-b1.ts (1205 lines) + en-b1.ts (696 lines) via 2 parallel subagents, audited/completed to spec. Per language: 30 lessons / 10 modules (fr: connectors, imparfait↔PC narrative, plus-que-parfait, conditionnel, y/en + double pronouns, relatives qui/que/où/dont, cause/consequence + bien que, travel/complaints + apartment ads, work/interview/studies, opinion + formal email capstone; en: narrative review, present perfect vs past simple, 1st/2nd conditionals, modals of obligation/advice, relative clauses, advanced linking, travel/problems, work/interview/emails, opinion/discussion, B1 capstone), 90 vocab (IPA + fa transliteration, examples/notes), dialogues dlg-06 «مشکل در هتل» + dlg-07 «مصاحبه‌ی کاری», culture cul-04/05, B1 exam 4 sections pass 70. Wired into fr.ts/en.ts additively; B1 available:true; placement noteFa → «مسیرهای A1، A2 و B1 … فعال‌اند»; «در حال ساخت» now lists B2+ only. api-checkup fr/en → 90. Validator 8/8 (fr 376 vocab/354 ex; en 384/339); tsc 0 src errors; eslint clean; 47/47 PASS. Browser E2E (fresh b1wave_check, deleted after): en course → 10 B1 modules render → en-b1-m0-l0 full walk (fill First «درست!», word_order 12 tiles «درست!» — fix-12 regression PASS on B1, matching «درست!») → completion summary → RELOAD persists (COMPLETED, «تمرین دوباره», 1/90) → DB rows verified (LessonProgress COMPLETED, 4 VocabCards, 3 ExerciseAttempts, LESSON event) → tests tab lists A1/A2/B1 exams; fr course: placement note «مسیرهای A1، A2 و B1 فرانسه فعال‌اند», 10 B1 modules, fr-b1-m0-l0 opens and renders Persian+French+SpeakButton. No new bugs. Pushed 86920cd; Pages rebuilt → build "built", live 200, fr-b1/en-b1 ids present in deployed chunk a55f652247b8577b.js. NOTE: sandbox reset had stripped the gh token from .git/config remote — restored from .env before push (known recurring issue).

## Incomplete / Not Started

- [x] GitHub Pages deployment LIVE: https://mooboona.github.io/zabanandan/ (repo made public — required for Pages on a free account; secrets never tracked, remote history clean). Deployed via gh-pages branch + .nojekyll (Jekyll was excluding the underscore-prefixed `_next/` assets — classic gotcha, diagnosed via live 404 on one chunk). Live E2E: register → enroll en → A2 lesson → exercises graded «درست!» → reload persists; zero console errors.
- [ ] B1 waves 2-4 (es+tr, ja+ar, zh+ru — wave 1 fr+en DONE; same additive pattern; each wave validated + E2E'd + pushed + Pages-synced).
- [ ] B2+ levels (after B1 completes — honest placeholders remain).
- [ ] Deployment to external hosting (owner decision documented in DEPLOYMENT.md when written).
- [ ] Admin panel polish if gaps found.

## Known Bugs

None known. Fixed so far: (1) enroll 401 in preview iframe — dual-mode auth; (2) stale service worker serving old app code — SW v2 network-first; (3) generic error on dead session — global 401 handler; (4) exercise state leaking to next exercise — key added; (5) SW caching dev chunks — SW v3 immutable-only; (6) fake streak — real tz-aware streak; (7) install banner nagging — 3-day memory; (8) banner covering lesson nav — in-flow; (9) TTS spoke Persian gloss — arrow stripped; (10) review queue raw fetch — api client; (11) stale scroll after navigation — scroll reset; (12) word_order check button never enabled — tile-count canCheck; (13) raw content fetch broke in cookie-blocked/static contexts — via api client; (14) trailing spaced punctuation graded false — norm trim.

Honest note on TTS quality: audio is real speech in all 8 languages and plays correctly (verified programmatically); pronunciation QUALITY per language (accents) could not be ear-checked by the assistant — ASR round-trip on fr suggested phonetically plausible output, ASR on ja/ar was inconclusive (ASR model is Chinese-biased). Owner should spot-check a few words per language; voices are switchable per language in one line (`VOICE_BY_LANG` in `src/lib/server/tts.ts`). The TTS upstream API rate-limits rapid bursts; failures surface a throttled toast and self-heal via cache.

## Latest Successful Tests

| Test | Expected | Actual | Pass/Fail |
|---|---|---|---|
| Browser: complete lesson 1 (fr) → DB rows | COMPLETED + cards + events | COMPLETED score 100, 3 cards, 2 events | PASS |
| Reload after lesson → list state | lesson shows completed, 1/30 | check icon + «مرور درس» + 1/30 | PASS |
| Exercise N → N+1 transition (after fix) | fresh exercise card | fresh, answerable | PASS |
| SRS review 3 cards (Good/Easy/Hard) → DB | SM-2 exact | ef 2.50/2.60/2.36, iv 1/1/0.5d | PASS |
| Dashboard stats after activity | honest numbers | due 0, 1 min, 3 words, 1 lesson | PASS |
| Placement test 6 items in browser | submit → TestAttempt | 83% passed, placementDone=true | PASS |
| A1 exam pass → certificate | serial issued | ZBD-FR-A1-58DD99 | PASS |
| Streak with tz=-210 (Tehran) vs tz=0 | 1 vs 2 | 1 vs 2 | PASS |
| Install banner: close → reload | stays hidden 3 days | stays hidden | PASS |
| SW v3: new code after reload | fresh bundle | fresh bundle | PASS |
| Checkup API script (post fix 8) | 47/47 | 47 PASS / 0 FAIL | PASS |
| Browser: fresh account → lesson 1 start→complete | all steps render+grade | 3× «درست!», summary shown | PASS |
| Browser: reload → progress + session persist | COMPLETED + 5 cards | COMPLETED + «مرور کن (5)» | PASS |
| Browser: SRS UI review (flip + grade) | count drops | 5 → 4 | PASS |
| Browser: 7 tabs render | no errors | all render, zero console errors | PASS |
| Fix 8: banner visible + «ادامه» clickable | no overlap | click OK desktop + mobile | PASS |
| TTS: 8 languages valid WAV (RIFF+dur) | all OK | 8/8 OK (0.6–3.2 s) | PASS |
| TTS: cache hit vs synth | much faster | 15 ms vs 1.0 s | PASS |
| TTS: auth/validation guards | 401/400 | 401 no-auth, 400 bad-lang/empty/long | PASS |
| Browser: lesson speaker plays real audio | plays to end | duration 0.7–1.0 s, currentTime=duration | PASS |
| Browser: mixed line sends clean text | target only | wire shows text=know | PASS |
| Browser: review flashcard speaker | plays, no flip | plays; card stays on front | PASS |
| Browser: dictionary speaker + detail dialog | plays | 0.9 s full playback | PASS |
| Review queue in no-cookie session (fix 10) | cards visible | card visible after fix | PASS |
| tsc --noEmit (src/) + eslint | clean | clean | PASS |
| API regression after audio work | 47/47 | 47 PASS / 0 FAIL | PASS |
| Browser console + server log | zero unexpected errors | zero (4xx only negative tests) | PASS |
| B1 wave 1: en-b1-m0-l0 full walk in browser | 3 exercises grade + complete | fill/word_order/matching «درست!» | PASS |
| B1 wave 1: reload persistence | COMPLETED + 1/90 + B1 exam listed | all present | PASS |
| B1 wave 1: DB rows | progress + 4 cards + 3 attempts + event | all rows verified | PASS |
| B1 wave 1: validator 8/8 + checkup 47/47 | clean | clean | PASS |
| B1 wave 1: Pages live + B1 chunks deployed | 200 + ids in bundle | 200 + a55f652… contains both | PASS |

## Current Technical Decisions

- Stack: Next.js 16 (App Router) + TypeScript + Tailwind 4 + shadcn/ui + Prisma/SQLite.
- Entire user-facing app is a client-side SPA inside `/` (sandbox exposes only `/`); APIs under `/api/*`.
- Session token: httpOnly cookie (SameSite=Lax) + localStorage `zbd_token` + `Authorization: Bearer` header. Both map to the same DB Session row. Needed because preview iframes block third-party cookies.
- Content lives in code (`src/content/*.ts`), versioned with the app (offline-friendly).

## Repository Status

- Remote: `github.com/mooboona/zabanandan`, `main` HEAD 86920cd (B1 wave 1 fr+en), `gh-pages` synced (Pages demo live, B1 included). NOTE: sandbox resets strip the gh token from .git/config remote — restore with `git remote set-url origin https://mooboona:<GITHUB_TOKEN>@github.com/mooboona/zabanandan.git` before pushing.
- PUSHED 2026-11-29. Security incident handled BEFORE push: `.env` was tracked in old local history (never pushed); history rebuilt as a single clean commit (orphan branch); `.env` now gitignored + untracked; GitHub API confirms `.env` is Not Found on the remote. No credential rotation needed since nothing was ever transmitted.

## Deployment Status

- Not deployed externally yet. Preview panel only. Final report (spec 30B) will include the 12 required items once a verified deployable milestone exists.

## Required External Actions (no secrets)

- Owner: if the old tab still shows the error, refresh once and sign in via recovery code if needed.

## Exact Next Development Tasks

1. B1 waves 2-4 (es+tr → ja+ar → zh+ru) — IN PROGRESS (wave 2 started).
2. Owner spot-checks pronunciation quality per language; switch voices via `VOICE_BY_LANG` if requested.
3. Deployment decision + DEPLOYMENT.md.

## Last Periodic Report

2026-11-29 12:42 UTC — sent via Telegram (OK). Content: B1 wave 1 (fr+en, 90 lessons each) reported as latest completed milestone since last periodic report; B1 wave 2 in progress (es-b1.ts ~half authored, tr-b1.ts not started); validator 8/8 + api-checkup 47/47; no new bugs; no owner action required (pronunciation spot-check still welcome); next: finish es+tr B1, then ja+ar, then zh+ru.

## Last Report

2026-11-30 (9) — B1 wave 1 (fr+en) created/validated/E2E'd/pushed/Pages-synced: fr+en now 90 lessons each; no new bugs; remote token restored after sandbox strip. 2026-11-30 (8) — A2 wave 4 (zh+ru) created/E2E'd/pushed; fixes 15–16 found/fixed/verified/shipped; Pages synced + live-verified. A2 phase COMPLETE (8 langs × A1+A2). Telegram reports OK. 2026-11-30 (7) — A2 wave 3 (ja+ar) created/E2E'd/pushed; Pages synced + live-verified. Sandbox-reset incident handled and disclosed (env + DB + git lineage recovered; new recovery codes delivered). Telegram reports OK. 2026-11-30 (6) — A2 wave 2 (es+tr) created/E2E'd/pushed; Pages demo rebuilt, synced, live-verified. No new bugs. Telegram report OK. 2026-11-30 (5) — A2 wave 1 (fr+en) authored/tested/pushed (fix 12 found in E2E), then GitHub Pages demo built, deployed LIVE, E2E-verified on the live site with fixes 13–14. 2026-11-29 (4) — Owner asked for lesson-wide pronunciation audio, then the next phase. Shipped /api/tts + SpeakButton everywhere words appear; verified all 8 languages + real in-browser playback. 3 more bugs found & fixed en route (mixed-text TTS, iframe review queue, scroll reset). Test accounts cleaned; 47/47 API regression PASS. THEN pushed the milestone to GitHub with a rebuilt clean history after discovering .env was tracked locally (never pushed; remote verified clean). Reports sent in Persian (Telegram, OK).
