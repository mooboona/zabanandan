// Typed client for the Zabandan API. All requests are relative paths.
// Static-host demo (GitHub Pages): when the bundle is built with
// NEXT_PUBLIC_DEMO=1, every call is served by the localStorage demo backend
// (src/lib/demo.ts) with the same response shapes — no server needed.
import { DEMO, demoRequest } from "./demo";
export type PublicUser = {
  id: string;
  username: string;
  displayName: string | null;
  avatarKey: string | null;
  role: string;
  uiLang: string;
  theme: string;
  textSize: string;
  createdAt: string;
};

export type CatalogEntry = {
  code: string;
  originalName: string;
  faName: string;
  enName: string;
  icon: string;
  accent: string;
  direction: "ltr" | "rtl";
  availableLevels: string[];
  levels: { id: string; label: { fa: string; en: string }; available: boolean }[];
  tutor?: { name: string; faIntro: string };
};

export type Enrollment = {
  langCode: string;
  status: string;
  placementDone: boolean;
  createdAt: string;
};

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

// Session token handling ----------------------------------------------------
// The preview environment renders the app inside a cross-origin iframe where
// browsers block third-party cookies, so cookie-only sessions fail (all
// authenticated APIs returned 401). We therefore also keep the token in
// localStorage and send it as `Authorization: Bearer <token>` on every call.
// The cookie remains set by the server and still works in normal first-party
// tabs; both paths resolve to the same server-side Session row.
const TOKEN_KEY = "zbd_token";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return null; // storage may be unavailable (private mode)
  }
}

function setToken(token: string | null) {
  if (typeof window === "undefined") return;
  try {
    if (token) window.localStorage.setItem(TOKEN_KEY, token);
    else window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* ignore */
  }
}

// Paths whose 401 is a NORMAL outcome (wrong code, not logged in at boot) —
// these must never trigger the global "session expired" handler.
const AUTH_PUBLIC_PATHS = new Set([
  "/api/auth/session",
  "/api/auth/register",
  "/api/auth/recover",
  "/api/auth/bootstrap",
  "/api/auth/logout",
]);

type UnauthorizedHandler = () => void;
let unauthorizedHandler: UnauthorizedHandler | null = null;

// The app registers this once at boot: when a PROTECTED api call returns 401
// while we believed we were logged in (token attached), the session is dead —
// surface a clear message instead of a generic "something went wrong".
export function onUnauthorized(handler: UnauthorizedHandler | null) {
  unauthorizedHandler = handler;
}

export function getSessionToken(): string | null {
  return getToken();
}

export function clearSessionToken() {
  setToken(null);
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (DEMO) {
    const token = getToken();
    const { status, body } = await demoRequest(path, init, token);
    if (status >= 400) {
      if (status === 401 && token && !AUTH_PUBLIC_PATHS.has(path.split("?")[0]) && unauthorizedHandler) {
        setToken(null);
        unauthorizedHandler();
      }
      const message = body && typeof body === "object" && "error" in body ? String((body as { error: unknown }).error) : `HTTP ${status}`;
      throw new ApiError(message, status);
    }
    return body as T;
  }
  const token = getToken();
  const res = await fetch(path, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });
  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = null;
  }
  if (!res.ok) {
    // Dead session on a protected call → notify the app shell (clear message
    // + redirect to sign-in) instead of surfacing a generic error.
    if (
      res.status === 401 &&
      token &&
      !AUTH_PUBLIC_PATHS.has(path.split("?")[0]) &&
      unauthorizedHandler
    ) {
      setToken(null);
      unauthorizedHandler();
    }
    const message =
      body && typeof body === "object" && "error" in body ? String((body as { error: unknown }).error) : `HTTP ${res.status}`;
    throw new ApiError(message, res.status);
  }
  return body as T;
}

// Binary variant (pronunciation audio): returns the raw response body as a Blob.
// Same 401 contract as request(): a dead session on this protected call resets
// the app to the sign-in flow instead of failing silently.
async function requestBlob(path: string): Promise<Blob> {
  if (DEMO) {
    // server-side TTS has no equivalent on static hosting — honest failure
    throw new ApiError("audio unavailable in demo", 503);
  }
  const token = getToken();
  const res = await fetch(path, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    cache: "no-store",
  });
  if (!res.ok) {
    if (res.status === 401 && token && unauthorizedHandler) {
      setToken(null);
      unauthorizedHandler();
    }
    throw new ApiError(`HTTP ${res.status}`, res.status);
  }
  return res.blob();
}

export const api = {
  session: () => request<{ user: PublicUser }>("/api/auth/session"),
  register: async (username: string) => {
    const r = await request<{ user: PublicUser; recoveryCode: string; token?: string }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ username }),
    });
    if (r.token) setToken(r.token);
    return { user: r.user, recoveryCode: r.recoveryCode };
  },
  recover: async (username: string, code: string) => {
    const r = await request<{ user: PublicUser; token?: string }>("/api/auth/recover", {
      method: "POST",
      body: JSON.stringify({ username, code }),
    });
    if (r.token) setToken(r.token);
    return { user: r.user };
  },
  logout: async () => {
    const r = await request<{ ok: true }>("/api/auth/logout", { method: "POST" });
    setToken(null);
    return r;
  },
  bootstrap: async (setupKey: string, username: string) => {
    const r = await request<{ user: PublicUser; recoveryCode: string; token?: string }>("/api/auth/bootstrap", {
      method: "POST",
      body: JSON.stringify({ setupKey, username }),
    });
    if (r.token) setToken(r.token);
    return { user: r.user, recoveryCode: r.recoveryCode };
  },

  updateProfile: (patch: Partial<Pick<PublicUser, "displayName" | "avatarKey" | "uiLang" | "theme" | "textSize">>) =>
    request<{ user: PublicUser }>("/api/profile", { method: "PATCH", body: JSON.stringify(patch) }),
  rotateRecovery: (currentCode: string) =>
    request<{ newCode: string }>("/api/profile/recovery", { method: "POST", body: JSON.stringify({ currentCode }) }),
  deactivate: () => request<{ ok: true }>("/api/profile/deactivate", { method: "POST" }),
  deleteAccount: () => request<{ ok: true }>("/api/profile/delete", { method: "POST", body: JSON.stringify({ confirm: true }) }),

  languages: () => request<{ catalog: CatalogEntry[]; enrollments: Enrollment[] }>("/api/languages"),
  tts: (lang: string, text: string) =>
    requestBlob(`/api/tts?lang=${encodeURIComponent(lang)}&text=${encodeURIComponent(text)}`),
  enroll: (langCode: string) =>
    request<{ enrollment: { langCode: string; status: string } }>("/api/languages/enroll", {
      method: "POST",
      body: JSON.stringify({ langCode }),
    }),
  manageLanguage: (langCode: string, action: "pause" | "resume" | "reactivate" | "remove") =>
    request<{ status: string }>(`/api/languages/manage`, {
      method: "PATCH",
      body: JSON.stringify({ langCode, action }),
    }),
  deleteLanguage: (langCode: string, confirm: string) =>
    request<{ ok: true }>(`/api/languages/${langCode}`, {
      method: "DELETE",
      body: JSON.stringify({ confirm }),
    }),

  content: <T>(code: string) => request<{ content: T }>(`/api/content/${code}`),
  progress: <T>(code: string) => request<T>(`/api/progress/${code}`),
  lessonProgress: (langCode: string, lessonId: string, completed: boolean, scorePercent?: number, minutes?: number) =>
    request<{ progress: { lessonId: string; status: string; attempts: number }; addedCards: number; nextLesson: string | null }>(
      "/api/progress/lesson",
      { method: "POST", body: JSON.stringify({ langCode, lessonId, completed, scorePercent, minutes }) },
    ),
  exerciseAttempt: (langCode: string, exerciseId: string, correct: boolean, answer?: unknown, lessonId?: string | null, source?: string) =>
    request<{ ok: true; errorNoteId: string | null }>("/api/progress/exercise", {
      method: "POST",
      body: JSON.stringify({ langCode, exerciseId, correct, answer, lessonId, source }),
    }),

  dueCards: (code: string) =>
    request<{ cards: { id: string; vocabId: string; reps: number; lapses: number; easiness: number; intervalDays: number; dueAt: string }[] }>(
      `/api/review/${code}`,
    ),
  gradeCards: (langCode: string, reviews: { vocabId: string; grade: number }[]) =>
    request<{ applied: number }>("/api/review/grade", { method: "POST", body: JSON.stringify({ langCode, reviews }) }),

  vocabManage: (langCode: string, payload: { action: "favorite" | "toggle-review" | "add"; vocabId?: string; favorite?: boolean; inReview?: boolean; vocabIds?: string[] }) =>
    request<{ favorite?: boolean; inReview?: boolean; added?: number }>("/api/vocab/manage", {
      method: "POST",
      body: JSON.stringify({ langCode, ...payload }),
    }),

  errorNotes: (code: string) =>
    request<{ notes: { id: string; exerciseId: string | null; prompt: string; userAnswer: string; correctAnswer: string; explanationFa: string | null; skill: string | null; timesMissed: number; resolved: boolean; due: boolean }[] }>(
      `/api/errors/${code}`,
    ),
  gradeError: (langCode: string, errorId: string, correct: boolean) =>
    request<{ resolved: boolean; nextReviewDays?: number }>("/api/errors/grade", {
      method: "POST",
      body: JSON.stringify({ langCode, errorId, correct }),
    }),

  submitTest: (langCode: string, kind: string, total: number, correct: number, level?: string, detail?: unknown) =>
    request<{ attempt: { id: string; scorePercent: number; passed: boolean }; certificate: { level: string; serial: string; issuedAt: string } | null }>(
      "/api/tests/submit",
      { method: "POST", body: JSON.stringify({ langCode, kind, total, correct, level, detail }) },
    ),

  certificates: () =>
    request<{ certificates: { id: string; langCode: string; level: string; learnerName: string; serial: string; issuedAt: string }[] }>(
      "/api/certificates",
    ),

  statsGlobal: () =>
    request<{ streakDays?: number; languages: { langCode: string; status: string; lessonsCompleted: number; vocabCount: number; dueCount: number; minutesThisWeek: number; lastActivity: string }[] }>(
      `/api/stats/global?tz=${new Date().getTimezoneOffset()}`,
    ),
  statsLang: (code: string) =>
    request<{
      daily: { date: string; minutes: number }[];
      weekly: LangReport;
      monthly: LangReport;
      lessonHistory: { lessonId: string; titleFa: string; status: string; attempts: number; lastScore: number | null; updatedAt: string }[];
      testHistory: { id: string; kind: string; level: string | null; total: number; correct: number; scorePercent: number; passed: boolean; createdAt: string }[];
      totals: { lessonsCompleted: number };
    }>(`/api/stats/${code}`),

  sync: (ops: unknown[]) => request<{ applied: number; failed: number }>("/api/sync", { method: "POST", body: JSON.stringify({ ops }) }),

  adminConfig: () => request<{ config: Record<string, string> }>("/api/admin/config"),
  adminSaveConfig: (patch: Record<string, string | boolean | number>) =>
    request<{ config: Record<string, string> }>("/api/admin/config", { method: "PUT", body: JSON.stringify(patch) }),
  adminUsers: () =>
    request<{ total: number; active: number; totalEnrollments: number; users: { username: string; displayName: string | null; status: string; role: string; createdAt: string }[] }>(
      "/api/admin/users",
    ),
  adminHealth: () => request<{ status: string; database: string; time: string }>("/api/admin/health"),
};

export type LangReport = {
  days: number;
  minutes: number;
  lessonsCompleted: number;
  reviews: number;
  tests: number;
  skills: { skill: string; labelFa: string; accuracy: number; total: number }[];
  strengths: { skill: string; labelFa: string; accuracy: number }[];
  weaknesses: { skill: string; labelFa: string; accuracy: number }[];
  suggestedFocus: string | null;
};
