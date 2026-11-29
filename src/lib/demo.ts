// Demo backend for static hosting (GitHub Pages, spec-honest: spec 4 never
// claims unverified capabilities). Activated ONLY when the bundle is built
// with NEXT_PUBLIC_DEMO=1 — static hosts have no server APIs and no database,
// so the client falls back to a localStorage-backed implementation with the
// same response shapes as the real API. All data stays on the visitor's own
// device; pronunciation audio (server-side TTS) is honestly unavailable.
import { scheduleNext, isDue, type Grade } from "@/lib/srs";
import { checkAnswer, findExercise, getContent } from "@/content";
import type { CatalogEntry, Enrollment, PublicUser } from "@/lib/client-api";
import type { Exercise } from "@/lib/content/types";

export const DEMO = process.env.NEXT_PUBLIC_DEMO === "1";

// ---------------------------------------------------------------- store ----

const STORE_KEY = "zbd_demo_v1";

interface CardState {
  favorite: boolean;
  inReview: boolean;
  reps: number;
  lapses: number;
  easiness: number;
  intervalDays: number;
  dueAt: string;
  lastReviewedAt?: string | null;
  sourceLessonId?: string | null;
  createdAt: string;
}
interface ProgressState {
  status: "IN_PROGRESS" | "COMPLETED";
  attempts: number;
  lastScore: number | null;
  completedAt: string | null;
  updatedAt: string;
}
interface ErrorNoteState {
  id: string;
  exerciseId: string | null;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string | null;
  skill: string | null;
  timesMissed: number;
  resolved: boolean;
  nextReviewAt: string | null;
  lastMissedAt: string | null;
}
interface EventState {
  id: string;
  kind: string;
  minutes: number | null;
  meta: string | null;
  createdAt: string;
}
interface TestState {
  id: string;
  kind: string;
  level: string | null;
  total: number;
  correct: number;
  scorePercent: number;
  passed: boolean;
  createdAt: string;
}
interface CertificateState {
  id: string;
  langCode: string;
  level: string;
  learnerName: string;
  serial: string;
  issuedAt: string;
}
interface DemoStore {
  user: PublicUser;
  recoveryCode: string;
  token: string;
  enrollments: Enrollment[];
  progress: Record<string, Record<string, ProgressState>>; // langCode -> lessonId
  cards: Record<string, Record<string, CardState>>; // langCode -> vocabId
  attempts: Record<string, { id: string; exerciseId: string; correct: boolean; createdAt: string }[]>;
  errorNotes: Record<string, ErrorNoteState[]>;
  events: Record<string, EventState[]>;
  tests: Record<string, TestState[]>;
  certificates: Record<string, CertificateState[]>;
}

function blankUser(username: string): PublicUser {
  return {
    id: uid(),
    username,
    displayName: null,
    avatarKey: null,
    role: "user",
    uiLang: "fa",
    theme: "system",
    textSize: "medium",
    createdAt: new Date().toISOString(),
  };
}
function uid(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `d-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}
function newStore(username: string): DemoStore {
  const user = blankUser(username);
  return {
    user,
    recoveryCode: recoveryCode(),
    token: uid(),
    enrollments: [],
    progress: {},
    cards: {},
    attempts: {},
    errorNotes: {},
    events: {},
    tests: {},
    certificates: {},
  };
}
function recoveryCode(): string {
  const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const g = () => Array.from({ length: 4 }, () => A[Math.floor(Math.random() * A.length)]).join("");
  return `${g()}-${g()}-${g()}`;
}
function load(): DemoStore | null {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as DemoStore) : null;
  } catch {
    return null;
  }
}
function save(s: DemoStore) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(s));
  } catch {
    /* storage full/private mode: demo silently loses persistence */
  }
}

// -------------------------------------------------------------- helpers ----

class DemoError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

const LANG_CODES = ["fr", "en", "es", "tr", "ja", "ar", "zh", "ru"] as const;

function catalogEntries(): CatalogEntry[] {
  return LANG_CODES.map((code) => {
    const c = getContent(code)!;
    return {
      code: c.meta.code,
      originalName: c.meta.originalName,
      faName: c.meta.faName,
      enName: c.meta.enName,
      icon: c.meta.icon,
      accent: c.meta.accent,
      direction: c.meta.direction,
      availableLevels: c.meta.levels.filter((l) => l.available).map((l) => l.id),
      levels: c.meta.levels.map((l) => ({ id: l.id, label: l.label, available: l.available })),
      tutor: { name: c.meta.tutor.name, faIntro: c.meta.tutor.faIntro },
    };
  });
}

function requireAuth(s: DemoStore | null, token: string | null): DemoStore {
  if (!s) throw new DemoError("no demo account on this device", 401);
  if (!token || token !== s.token) throw new DemoError("unauthenticated", 401);
  return s;
}
function requireEnrollment(s: DemoStore, langCode: string): Enrollment {
  const e = s.enrollments.find((x) => x.langCode === langCode && x.status === "ACTIVE");
  if (!e) throw new DemoError("language not enrolled", 404);
  return e;
}
function content(code: string) {
  const c = getContent(code);
  if (!c) throw new DemoError("unknown language", 404);
  return c;
}
function events(s: DemoStore, lang: string): EventState[] {
  s.events[lang] ??= [];
  return s.events[lang];
}
function logEvent(s: DemoStore, lang: string, kind: string, minutes: number | null, meta: unknown) {
  events(s, lang).push({ id: uid(), kind, minutes, meta: meta ? JSON.stringify(meta) : null, createdAt: new Date().toISOString() });
}

function extractCorrectAnswer(ex: Exercise): string {
  switch (ex.kind) {
    case "multiple_choice":
    case "dialogue_complete":
      return ex.options[ex.answerIndex] ?? "—";
    case "fill_blank":
    case "translation":
    case "dictation":
      return ex.accepted[0] ?? "—";
    case "word_order":
      return ex.answer;
    case "error_detection":
      return String(ex.correction ?? "—");
    case "matching":
      return "همه‌ی جفت‌های درست";
    case "open_writing":
      return ex.sampleAnswer;
    default:
      return "—";
  }
}

// streak: consecutive LOCAL calendar days with any event (tz-offset aware)
function streakDays(s: DemoStore, tzOffsetMinutes: number): number {
  const evs = Object.values(s.events).flat();
  if (evs.length === 0) return 0;
  const localKey = (iso: string) => {
    const d = new Date(new Date(iso).getTime() - tzOffsetMinutes * 60000);
    return d.toISOString().slice(0, 10);
  };
  const days = new Set(evs.map((e) => localKey(e.createdAt)));
  let streak = 0;
  const cur = new Date();
  for (;;) {
    const key = new Date(cur.getTime() - tzOffsetMinutes * 60000).toISOString().slice(0, 10);
    if (days.has(key)) {
      streak++;
      cur.setTime(cur.getTime() - 24 * 3600 * 1000);
    } else break;
  }
  return streak;
}

const SKILL_LABELS: Record<string, string> = {
  vocabulary: "واژگان",
  grammar: "دستور زبان",
  listening: "شنیداری",
  reading: "خواندن",
  writing: "نوشتن",
  culture: "فرهنگ",
};

function summarize(s: DemoStore, code: string, days: number, since: number) {
  const c = content(code);
  const ev = events(s, code).filter((e) => new Date(e.createdAt).getTime() >= since);
  const att = (s.attempts[code] ?? []).filter((a) => new Date(a.createdAt).getTime() >= since);
  const minutes = ev.reduce((acc, e) => acc + (e.minutes ?? 0), 0);
  const lessonsCompleted = ev.filter((e) => e.kind === "LESSON_COMPLETED").length;
  const reviews = ev.filter((e) => e.kind === "REVIEW_DONE").reduce((acc, e) => {
    try {
      return acc + (JSON.parse(e.meta ?? "{}").count ?? 1);
    } catch {
      return acc + 1;
    }
  }, 0);
  const tests = ev.filter((e) => e.kind === "TEST_DONE").length;
  const bySkill: Record<string, { correct: number; total: number }> = {};
  for (const a of att) {
    const ex = findExercise(code, a.exerciseId);
    if (!ex) continue;
    bySkill[ex.skill] ??= { correct: 0, total: 0 };
    bySkill[ex.skill].total++;
    if (a.correct) bySkill[ex.skill].correct++;
  }
  const skills = Object.entries(bySkill).map(([skill, v]) => ({
    skill,
    labelFa: SKILL_LABELS[skill] ?? skill,
    accuracy: Math.round((v.correct / v.total) * 100),
    total: v.total,
  }));
  const withData = skills.filter((x) => x.total >= 3);
  const strengths = [...withData].sort((a, b) => b.accuracy - a.accuracy).slice(0, 2);
  const weaknesses = [...withData].sort((a, b) => a.accuracy - b.accuracy).slice(0, 2);
  return {
    days,
    minutes,
    lessonsCompleted,
    reviews,
    tests,
    skills,
    strengths,
    weaknesses,
    suggestedFocus: weaknesses[0]?.labelFa ?? null,
  };
}

// --------------------------------------------------------------- router ----

async function readBody(init?: RequestInit): Promise<Record<string, unknown>> {
  if (!init?.body) return {};
  try {
    return JSON.parse(String(init.body)) as Record<string, unknown>;
  } catch {
    return {};
  }
}

async function loadContent(code: string) {
  const c = getContent(code);
  if (!c) throw new DemoError("unknown language", 404);
  return c;
}

export async function demoRequest(
  path: string,
  init: RequestInit | undefined,
  token: string | null,
): Promise<{ status: number; body: unknown }> {
  const [rawPath, query] = path.split("?");
  const p = rawPath.replace(/\/+$/, "");
  const method = (init?.method ?? "GET").toUpperCase();
  const url = new URL(path, "http://demo.local");
  const store = load();
  const ok = (body: unknown, status = 200) => ({ status, body });

  try {
    // ---- auth -------------------------------------------------------------
    if (p === "/api/auth/register" && method === "POST") {
      const body = await readBody(init);
      const username = String(body.username ?? "").trim();
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) throw new DemoError("username must be 3-20 latin letters/digits/underscore");
      const s = load();
      if (s && s.user.username === username) throw new DemoError("username already taken on this device", 409);
      const ns = newStore(username);
      save(ns);
      return ok({ user: ns.user, recoveryCode: ns.recoveryCode, token: ns.token });
    }
    if (p === "/api/auth/recover" && method === "POST") {
      const body = await readBody(init);
      const username = String(body.username ?? "").trim();
      const code = String(body.code ?? "").trim().toUpperCase();
      if (!store || store.user.username !== username || store.recoveryCode.toUpperCase() !== code) {
        throw new DemoError("invalid username or recovery code", 401);
      }
      store.token = uid();
      save(store);
      return ok({ user: store.user, token: store.token });
    }
    if (p === "/api/auth/session") {
      const s = requireAuth(store, token);
      return ok({ user: s.user });
    }
    if (p === "/api/auth/logout" && method === "POST") {
      if (store) {
        store.token = uid(); // old token dies
        save(store);
      }
      return ok({ ok: true });
    }

    // ---- profile ----------------------------------------------------------
    if (p === "/api/profile" && method === "PATCH") {
      const s = requireAuth(store, token);
      const body = await readBody(init);
      for (const k of ["displayName", "avatarKey", "uiLang", "theme", "textSize"] as const) {
        if (body[k] !== undefined) (s.user as Record<string, unknown>)[k] = body[k];
      }
      save(s);
      return ok({ user: s.user });
    }
    if (p === "/api/profile/recovery" && method === "POST") {
      const s = requireAuth(store, token);
      const body = await readBody(init);
      if (String(body.currentCode ?? "").toUpperCase() !== s.recoveryCode.toUpperCase()) {
        throw new DemoError("current recovery code is wrong", 400);
      }
      s.recoveryCode = recoveryCode();
      save(s);
      return ok({ newCode: s.recoveryCode });
    }
    if (p === "/api/profile/deactivate" && method === "POST") {
      requireAuth(store, token);
      return ok({ ok: true });
    }
    if (p === "/api/profile/delete" && method === "POST") {
      requireAuth(store, token);
      try {
        localStorage.removeItem(STORE_KEY);
      } catch {
        /* ignore */
      }
      return ok({ ok: true });
    }

    // ---- languages --------------------------------------------------------
    if (p === "/api/languages" && method === "GET") {
      return ok({ catalog: catalogEntries(), enrollments: store?.enrollments ?? [] });
    }
    if (p === "/api/languages/enroll" && method === "POST") {
      const s = requireAuth(store, token);
      const body = await readBody(init);
      const langCode = String(body.langCode ?? "");
      content(langCode); // 404 when unknown
      let e = s.enrollments.find((x) => x.langCode === langCode);
      if (!e) {
        e = { langCode, status: "ACTIVE", placementDone: false, createdAt: new Date().toISOString() };
        s.enrollments.push(e);
        save(s);
      } else if (e.status !== "ACTIVE") {
        e.status = "ACTIVE";
        save(s);
      }
      return ok({ enrollment: { langCode, status: e.status } });
    }
    if (p === "/api/languages/manage" && method === "PATCH") {
      const s = requireAuth(store, token);
      const body = await readBody(init);
      const langCode = String(body.langCode ?? "");
      const action = String(body.action ?? "");
      const e = s.enrollments.find((x) => x.langCode === langCode);
      if (!e) throw new DemoError("not enrolled", 404);
      if (action === "pause") e.status = "PAUSED";
      else if (action === "resume" || action === "reactivate") e.status = "ACTIVE";
      else if (action === "remove") e.status = "REMOVED";
      else throw new DemoError("invalid action");
      save(s);
      return ok({ status: e.status });
    }
    if (/^\/api\/languages\/[a-z]{2}$/.test(p) && method === "DELETE") {
      const s = requireAuth(store, token);
      const langCode = p.slice(p.lastIndexOf("/") + 1);
      const body = await readBody(init);
      if (String(body.confirm ?? "") !== langCode) throw new DemoError("confirmation required");
      s.enrollments = s.enrollments.filter((x) => x.langCode !== langCode);
      for (const k of ["progress", "cards", "attempts", "errorNotes", "events", "tests", "certificates"]) {
        delete (s as unknown as Record<string, Record<string, unknown>>)[k][langCode];
      }
      save(s);
      return ok({ ok: true });
    }

    // ---- content ----------------------------------------------------------
    if (/^\/api\/content\/[a-z]{2}$/.test(p) && method === "GET") {
      const code = p.slice(p.lastIndexOf("/") + 1);
      return ok({ content: await loadContent(code) });
    }

    // ---- progress ---------------------------------------------------------
    if (/^\/api\/progress\/[a-z]{2}$/.test(p) && method === "GET") {
      const s = requireAuth(store, token);
      const code = p.slice(p.lastIndexOf("/") + 1);
      const e = requireEnrollment(s, code);
      const c = content(code);
      const now = new Date();
      const prog = s.progress[code] ?? {};
      const cards = s.cards[code] ?? {};
      const notes = (s.errorNotes[code] ?? []).filter((n) => !n.resolved);
      const certs = (s.certificates[code] ?? []).slice().reverse();
      const dueCards = Object.values(cards).filter((x) => isDue(x, now)).length;
      const dueErrors = notes.filter((n) => !n.nextReviewAt || new Date(n.nextReviewAt) <= now).length;
      const lessons = c.lessons.map((l) => {
        const pr = prog[l.id];
        return {
          id: l.id,
          module: l.module,
          level: l.level,
          titleFa: l.title.fa,
          status: pr ? pr.status : "NOT_STARTED",
          attempts: pr?.attempts ?? 0,
          lastScore: pr?.lastScore ?? null,
        };
      });
      const nextLesson = lessons.find((l) => l.status !== "COMPLETED")?.id ?? null;
      const recent = Object.entries(prog)
        .filter(([, v]) => v.status !== "COMPLETED")
        .sort((a, b) => (b[1].updatedAt > a[1].updatedAt ? 1 : -1))[0];
      return ok({
        placementDone: e.placementDone,
        status: e.status,
        lessons,
        nextLesson,
        continueLesson: recent?.[0] ?? nextLesson,
        vocabCount: Object.keys(cards).length,
        favoriteCount: Object.values(cards).filter((x) => x.favorite).length,
        errorCount: notes.length,
        dueCards,
        dueErrors,
        certificates: certs.map((x) => ({ id: x.id, level: x.level, serial: x.serial, issuedAt: x.issuedAt })),
        cards: Object.entries(cards).map(([vocabId, x]) => ({ vocabId, ...x })),
      });
    }
    if (p === "/api/progress/lesson" && method === "POST") {
      const s = requireAuth(store, token);
      const body = await readBody(init);
      const langCode = String(body.langCode ?? "");
      const lessonId = String(body.lessonId ?? "");
      const completed = Boolean(body.completed);
      const scorePercent = typeof body.scorePercent === "number" ? body.scorePercent : undefined;
      const minutes = typeof body.minutes === "number" ? body.minutes : undefined;
      const e = requireEnrollment(s, langCode);
      void e;
      const c = content(langCode);
      const lesson = c.lessons.find((l) => l.id === lessonId);
      if (!lesson) throw new DemoError("unknown lesson", 404);
      const prog = (s.progress[langCode] ??= {});
      const now = new Date().toISOString();
      const existing = prog[lessonId];
      if (existing) {
        existing.attempts += 1;
        if (completed) existing.status = "COMPLETED";
        if (!existing.completedAt && completed) existing.completedAt = now;
        if (typeof scorePercent === "number") existing.lastScore = Math.max(existing.lastScore ?? 0, Math.round(scorePercent));
        existing.updatedAt = now;
      } else {
        prog[lessonId] = {
          status: completed ? "COMPLETED" : "IN_PROGRESS",
          attempts: 1,
          lastScore: typeof scorePercent === "number" ? Math.round(scorePercent) : null,
          completedAt: completed ? now : null,
          updatedAt: now,
        };
      }
      let addedCards = 0;
      if (completed && !existing?.completedAt) {
        const cards = (s.cards[langCode] ??= {});
        for (const vocabId of lesson.vocabIds) {
          if (!cards[vocabId]) {
            cards[vocabId] = {
              favorite: false,
              inReview: true,
              reps: 0,
              lapses: 0,
              easiness: 2.5,
              intervalDays: 0,
              dueAt: now,
              sourceLessonId: lessonId,
              createdAt: now,
            };
            addedCards++;
          }
        }
      }
      logEvent(s, langCode, completed ? "LESSON_COMPLETED" : "LESSON_STARTED", typeof minutes === "number" && minutes > 0 && minutes < 180 ? Math.round(minutes) : null, { lessonId, scorePercent: scorePercent ?? null });
      const done = new Set(Object.entries(s.progress[langCode]).filter(([, v]) => v.status === "COMPLETED").map(([k]) => k));
      const next = c.lessons.find((l) => !done.has(l.id))?.id ?? null;
      save(s);
      const st = s.progress[langCode][lessonId];
      return ok({ progress: { lessonId, status: st.status, attempts: st.attempts }, addedCards, nextLesson: next });
    }
    if (p === "/api/progress/exercise" && method === "POST") {
      const s = requireAuth(store, token);
      const body = await readBody(init);
      const langCode = String(body.langCode ?? "");
      const exerciseId = String(body.exerciseId ?? "");
      requireEnrollment(s, langCode);
      const ex = findExercise(langCode, exerciseId);
      if (!ex) throw new DemoError("unknown exercise", 404);
      const correct = checkAnswer(langCode, ex, body.answer);
      (s.attempts[langCode] ??= []).push({ id: uid(), exerciseId, correct, createdAt: new Date().toISOString() });
      let errorNoteId: string | null = null;
      if (!correct) {
        const notes = (s.errorNotes[langCode] ??= []);
        const found = notes.find((n) => n.exerciseId === exerciseId && !n.resolved);
        if (found) {
          found.timesMissed += 1;
          found.userAnswer = String(body.answer ?? "");
          errorNoteId = found.id;
        } else {
          const n: ErrorNoteState = {
            id: uid(),
            exerciseId,
            prompt: ex.promptFa,
            userAnswer: String(body.answer ?? ""),
            correctAnswer: extractCorrectAnswer(ex),
            explanation: ex.explanationFa ?? null,
            skill: ex.skill,
            timesMissed: 1,
            resolved: false,
            nextReviewAt: null,
            lastMissedAt: new Date().toISOString(),
          };
          notes.push(n);
          errorNoteId = n.id;
        }
      }
      save(s);
      return ok({ ok: true, errorNoteId });
    }

    // ---- review (SRS) ------------------------------------------------------
    if (/^\/api\/review\/[a-z]{2}$/.test(p) && method === "GET") {
      const s = requireAuth(store, token);
      const code = p.slice(p.lastIndexOf("/") + 1);
      requireEnrollment(s, code);
      const now = new Date();
      const cards = Object.entries(s.cards[code] ?? {})
        .filter(([, x]) => isDue(x, now))
        .map(([vocabId, x], i) => ({ id: `card-${i}`, vocabId, reps: x.reps, lapses: x.lapses, easiness: x.easiness, intervalDays: x.intervalDays, dueAt: x.dueAt }));
      return ok({ cards });
    }
    if (p === "/api/review/grade" && method === "POST") {
      const s = requireAuth(store, token);
      const body = await readBody(init);
      const langCode = String(body.langCode ?? "");
      const reviews = Array.isArray(body.reviews) ? (body.reviews as { vocabId: string; grade: number }[]) : [];
      requireEnrollment(s, langCode);
      let applied = 0;
      const cards = (s.cards[langCode] ??= {});
      for (const r of reviews.slice(0, 100)) {
        if (typeof r?.vocabId !== "string") continue;
        const card = cards[r.vocabId];
        if (!card) continue;
        const grade = (r.grade === 0 || r.grade === 1 || r.grade === 2 || r.grade === 3 ? r.grade : 2) as Grade;
        const next = scheduleNext({ reps: card.reps, lapses: card.lapses, easiness: card.easiness, intervalDays: card.intervalDays }, grade);
        Object.assign(card, next, { lastReviewedAt: new Date().toISOString(), inReview: true });
        applied++;
      }
      if (applied > 0) logEvent(s, langCode, "REVIEW_DONE", null, { count: applied });
      save(s);
      return ok({ applied });
    }

    // ---- vocab -------------------------------------------------------------
    if (p === "/api/vocab/manage" && method === "POST") {
      const s = requireAuth(store, token);
      const body = await readBody(init);
      const langCode = String(body.langCode ?? "");
      requireEnrollment(s, langCode);
      const cards = (s.cards[langCode] ??= {});
      const action = String(body.action ?? "");
      if (action === "favorite") {
        const vocabId = String(body.vocabId ?? "");
        const card = cards[vocabId];
        if (!card) throw new DemoError("unknown vocab", 404);
        card.favorite = Boolean(body.favorite);
        save(s);
        return ok({ favorite: card.favorite });
      }
      if (action === "toggle-review") {
        const vocabId = String(body.vocabId ?? "");
        const card = cards[vocabId];
        if (!card) throw new DemoError("unknown vocab", 404);
        card.inReview = body.inReview !== undefined ? Boolean(body.inReview) : !card.inReview;
        save(s);
        return ok({ inReview: card.inReview });
      }
      if (action === "add") {
        const ids = Array.isArray(body.vocabIds) ? (body.vocabIds as string[]) : [];
        let added = 0;
        const now = new Date().toISOString();
        for (const vocabId of ids) {
          if (!cards[vocabId]) {
            cards[vocabId] = { favorite: false, inReview: true, reps: 0, lapses: 0, easiness: 2.5, intervalDays: 0, dueAt: now, createdAt: now };
            added++;
          }
        }
        save(s);
        return ok({ added });
      }
      throw new DemoError("invalid action");
    }

    // ---- error notebook -----------------------------------------------------
    if (/^\/api\/errors\/[a-z]{2}$/.test(p) && method === "GET") {
      const s = requireAuth(store, token);
      const code = p.slice(p.lastIndexOf("/") + 1);
      requireEnrollment(s, code);
      const now = new Date();
      return ok({
        notes: (s.errorNotes[code] ?? []).map((n) => ({
          id: n.id,
          exerciseId: n.exerciseId,
          prompt: n.prompt,
          userAnswer: n.userAnswer,
          correctAnswer: n.correctAnswer,
          explanationFa: n.explanation,
          skill: n.skill,
          timesMissed: n.timesMissed,
          resolved: n.resolved,
          due: !n.nextReviewAt || new Date(n.nextReviewAt) <= now,
        })),
      });
    }
    if (p === "/api/errors/grade" && method === "POST") {
      const s = requireAuth(store, token);
      const body = await readBody(init);
      const langCode = String(body.langCode ?? "");
      const errorId = String(body.errorId ?? "");
      const correct = Boolean(body.correct);
      requireEnrollment(s, langCode);
      const note = (s.errorNotes[langCode] ?? []).find((n) => n.id === errorId);
      if (!note) throw new DemoError("error note not found", 404);
      if (correct) {
        note.resolved = true;
        save(s);
        return ok({ resolved: true });
      }
      const days = Math.min(7, Math.max(2, note.timesMissed));
      note.timesMissed += 1;
      note.nextReviewAt = new Date(Date.now() + days * 24 * 3600 * 1000).toISOString();
      note.lastMissedAt = new Date().toISOString();
      save(s);
      return ok({ resolved: false, nextReviewDays: days });
    }

    // ---- tests ---------------------------------------------------------------
    if (p === "/api/tests/submit" && method === "POST") {
      const s = requireAuth(store, token);
      const body = await readBody(init);
      const langCode = String(body.langCode ?? "");
      const kind = String(body.kind ?? "");
      const level = body.level ? String(body.level) : undefined;
      const total = Number(body.total ?? 0);
      const correct = Number(body.correct ?? 0);
      const detail = body.detail;
      if (!langCode || !kind || !total || total <= 0) throw new DemoError("langCode, kind, total, correct required");
      if (!["PLACEMENT", "LEVEL", "CHAPTER", "SKILL"].includes(kind)) throw new DemoError("invalid kind");
      const e = requireEnrollment(s, langCode);
      const c = content(langCode);
      const scorePercent = Math.round((correct / total) * 100);
      let passPercent = 0;
      if (kind === "LEVEL" && level) {
        const exam = c.tests.levelExams.find((x) => x.level === level);
        if (!exam) throw new DemoError("unknown level exam", 404);
        passPercent = exam.passPercent;
      }
      const passed = kind === "PLACEMENT" ? true : scorePercent >= passPercent;
      const attempt: TestState = { id: uid(), kind, level: level ?? null, total, correct, scorePercent, passed, createdAt: new Date().toISOString() };
      (s.tests[langCode] ??= []).unshift(attempt);
      logEvent(s, langCode, "TEST_DONE", null, { kind, level: level ?? null, scorePercent });
      let certificate: { level: string; serial: string; issuedAt: string } | null = null;
      if (kind === "PLACEMENT") {
        e.placementDone = true;
      }
      if (kind === "LEVEL" && passed && level) {
        const certs = (s.certificates[langCode] ??= []);
        if (!certs.some((x) => x.level === level)) {
          const hex = Array.from({ length: 3 }, () => Math.floor(Math.random() * 256).toString(16).padStart(2, "0")).join("").toUpperCase();
          const cert: CertificateState = {
            id: uid(),
            langCode,
            level,
            learnerName: s.user.displayName ?? s.user.username,
            serial: `ZBD-${langCode.toUpperCase()}-${level}-${hex}`,
            issuedAt: new Date().toISOString(),
          };
          certs.push(cert);
          certificate = { level: cert.level, serial: cert.serial, issuedAt: cert.issuedAt };
        }
      }
      save(s);
      return ok({ attempt: { id: attempt.id, scorePercent, passed }, certificate });
    }

    // ---- certificates ----------------------------------------------------------
    if (p === "/api/certificates" && method === "GET") {
      const s = requireAuth(store, token);
      const all = Object.entries(s.certificates).flatMap(([langCode, certs]) =>
        certs.map((x) => ({ id: x.id, langCode, level: x.level, learnerName: x.learnerName, serial: x.serial, issuedAt: x.issuedAt })),
      );
      return ok({ certificates: all });
    }

    // ---- stats -----------------------------------------------------------------
    if (p === "/api/stats/global" && method === "GET") {
      const s = requireAuth(store, token);
      const tz = Number(url.searchParams.get("tz") ?? "0") || 0;
      const cards = s.enrollments.map((e) => {
        const prog = Object.values(s.progress[e.langCode] ?? {});
        const cardList = Object.values(s.cards[e.langCode] ?? {});
        const now = new Date();
        const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
        return {
          langCode: e.langCode,
          status: e.status,
          lessonsCompleted: prog.filter((x) => x.status === "COMPLETED").length,
          vocabCount: cardList.length,
          dueCount: cardList.filter((x) => isDue(x, now)).length,
          minutesThisWeek: events(s, e.langCode)
            .filter((x) => new Date(x.createdAt).getTime() >= weekAgo)
            .reduce((acc, x) => acc + (x.minutes ?? 0), 0),
          lastActivity:
            events(s, e.langCode)
              .map((x) => x.createdAt)
              .sort()
              .at(-1) ?? e.createdAt,
        };
      });
      return ok({ languages: cards, streakDays: streakDays(s, tz) });
    }
    if (/^\/api\/stats\/[a-z]{2}$/.test(p) && method === "GET") {
      const s = requireAuth(store, token);
      const code = p.slice(p.lastIndexOf("/") + 1);
      requireEnrollment(s, code);
      const c = content(code);
      const now = Date.now();
      const daily: { date: string; minutes: number }[] = [];
      for (let i = 29; i >= 0; i--) {
        const key = new Date(now - i * 24 * 3600 * 1000).toISOString().slice(0, 10);
        const minutes = events(s, code)
          .filter((x) => x.createdAt.slice(0, 10) === key)
          .reduce((acc, x) => acc + (x.minutes ?? 0), 0);
        daily.push({ date: key, minutes });
      }
      const week = summarize(s, code, 7, now - 7 * 24 * 3600 * 1000);
      const month = summarize(s, code, 30, now - 30 * 24 * 3600 * 1000);
      const titleOf = new Map(c.lessons.map((l) => [l.id, l.title.fa]));
      const prog = Object.entries(s.progress[code] ?? {}).sort((a, b) => (b[1].updatedAt > a[1].updatedAt ? 1 : -1));
      return ok({
        daily,
        weekly: week,
        monthly: month,
        lessonHistory: prog.slice(0, 50).map(([lessonId, x]) => ({
          lessonId,
          titleFa: titleOf.get(lessonId) ?? lessonId,
          status: x.status,
          attempts: x.attempts,
          lastScore: x.lastScore,
          updatedAt: x.updatedAt,
        })),
        testHistory: s.tests[code] ?? [],
        totals: { lessonsCompleted: prog.filter(([, x]) => x.status === "COMPLETED").length },
      });
    }

    // ---- sync / admin (demo honest limits) --------------------------------------
    if (p === "/api/sync") return ok({ applied: 0, failed: 0 });
    if (p.startsWith("/api/admin/")) throw new DemoError("admin is unavailable in the demo", 403);
    if (p === "/api/tts") throw new DemoError("audio is not available in the static demo", 503);

    throw new DemoError("not found in demo", 404);
  } catch (e) {
    if (e instanceof DemoError) return { status: e.status, body: { error: e.message } };
    return { status: 500, body: { error: "demo backend failure" } };
  }
}
