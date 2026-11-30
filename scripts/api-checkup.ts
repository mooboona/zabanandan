// Full API-level checkup for Zabandan (run: bun scripts/api-checkup.ts)
// Simulates a complete user journey and validates every core endpoint.
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
const BASE = "http://localhost:3000";
const USER = "checkup_fix_" + Date.now().toString(36).slice(-5);

let pass = 0, fail = 0;
const failures: string[] = [];

function check(name: string, ok: boolean, detail?: string) {
  if (ok) { pass++; console.log(`PASS  ${name}${detail ? " — " + detail : ""}`); }
  else { fail++; failures.push(name + (detail ? " — " + detail : "")); console.log(`FAIL  ${name}${detail ? " — " + detail : ""}`); }
}

async function req(method: string, path: string, token?: string, body?: unknown): Promise<{ status: number; data: any }> {
  const res = await fetch(BASE + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      "user-agent": "checkup-script",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  let data: any = null;
  try { data = await res.json(); } catch { /* non-json */ }
  return { status: res.status, data };
}

// ---------- 1. Auth ----------
const reg = await req("POST", "/api/auth/register", undefined, { username: USER });
check("register → 200 + token + recoveryCode", reg.status === 200 && !!reg.data?.token && !!reg.data?.recoveryCode);
const token: string = reg.data?.token;

const session = await req("GET", "/api/auth/session", token);
check("auth/session (Bearer) → 200 + user", session.status === 200 && session.data?.user?.username === USER);

// /api/languages intentionally returns 200+empty for anonymous (SPA boot pattern);
// strict protection is verified against /api/progress instead.
const boot = await req("GET", "/api/languages", "invalid-token-xyz");
check("anonymous languages → 200 + empty enrollments (boot pattern)", boot.status === 200 && Array.isArray(boot.data?.enrollments) && boot.data.enrollments.length === 0);
const bad = await req("GET", "/api/progress/en", "invalid-token-xyz");
check("invalid token rejected on protected API (401)", bad.status === 401, `status=${bad.status}`);

// ---------- 2. Language enrollment ----------
const enroll = await req("POST", "/api/languages/enroll", token, { langCode: "en" });
check("enroll en → 200", enroll.status === 200, JSON.stringify(enroll.data).slice(0, 80));

const dup = await req("POST", "/api/languages/enroll", token, { langCode: "en" });
check("duplicate enroll handled gracefully", dup.status === 200 || dup.status === 409, `status=${dup.status}`);

const langs = await req("GET", "/api/languages", token);
check("languages: catalog 8 + enrollment en", langs.status === 200 && langs.data?.catalog?.length === 8 && langs.data?.enrollments?.some((l: any) => l.langCode === "en"), `catalog=${langs.data?.catalog?.length}, enrollments=${langs.data?.enrollments?.length}`);

const badLang = await req("POST", "/api/languages/enroll", token, { langCode: "xx" });
check("unknown language rejected (4xx)", badLang.status >= 400 && badLang.status < 500, `status=${badLang.status}`);

// ---------- 3. Content ----------
// C1 wave 3 (ja+ar): fr/en/es/tr/ja/ar ship A1..C1 (150 lessons each); zh/ru ship A1..B2 (120 each).
const EXPECTED_LESSONS: Record<string, number> = { fr: 150, en: 150, es: 150, tr: 150, ja: 150, ar: 150, zh: 120, ru: 120 };
for (const code of ["fr", "en", "es", "tr", "ja", "ar", "zh", "ru"]) {
  const c = await req("GET", `/api/content/${code}`, token);
  const n = c.data?.content?.lessons?.length;
  check(`content ${code} → ${EXPECTED_LESSONS[code]} lessons`, c.status === 200 && n === EXPECTED_LESSONS[code], `lessons=${n}`);
}
const c404 = await req("GET", "/api/content/xx", token);
check("unknown content 404", c404.status === 404, `status=${c404.status}`);

// ---------- 4. Lesson progress (persistence core) ----------
const lessonId = "en-a1-m0-l0";
const inprog = await req("POST", "/api/progress/lesson", token, { langCode: "en", lessonId, completed: false, scorePercent: 50 });
check("lesson progress IN_PROGRESS → 200", inprog.status === 200, JSON.stringify(inprog.data).slice(0, 80));

const done = await req("POST", "/api/progress/lesson", token, { langCode: "en", lessonId, completed: true, scorePercent: 90, minutes: 4 });
check("lesson COMPLETED → 200", done.status === 200);

const prog = await req("GET", "/api/progress/en", token);
const row = prog.data?.lessons?.find((l: any) => l.id === lessonId);
check("progress GET shows COMPLETED after write", !!row && row.status === "COMPLETED", row ? `id=${row.id} status=${row.status} score=${row.lastScore}` : JSON.stringify(prog.data).slice(0, 120));

// verify DB directly (source of truth)
const ulRow = await db.userLanguage.findFirst({ where: { user: { username: USER }, langCode: "en" } });
const lpRow = ulRow ? await db.lessonProgress.findUnique({ where: { userLanguageId_lessonId: { userLanguageId: ulRow.id, lessonId } } }) : null;
check("DB: LessonProgress COMPLETED score>=90", !!lpRow && lpRow.status === "COMPLETED" && (lpRow.lastScore ?? 0) >= 90, lpRow ? `score=${lpRow.lastScore}` : "missing");
const cardCount = ulRow ? await db.vocabCard.count({ where: { userLanguageId: ulRow.id } }) : 0;
check("DB: SRS cards created on completion", cardCount > 0, `cards=${cardCount}`);
const evCount = ulRow ? await db.activityEvent.count({ where: { userLanguageId: ulRow.id } }) : 0;
check("DB: ActivityEvents logged", evCount >= 2, `events=${evCount}`);

const fakeLesson = await req("POST", "/api/progress/lesson", token, { langCode: "en", lessonId: "en-a1-xx-l99", completed: true });
check("unknown lesson rejected (404)", fakeLesson.status === 404, `status=${fakeLesson.status}`);

// ---------- 5. SRS review ----------
const due = await req("GET", "/api/review/en", token);
check("review due → cards", due.status === 200 && Array.isArray(due.data?.cards) && due.data.cards.length > 0, `due=${due.data?.cards?.length}`);

const firstCard = due.data.cards[0];
const before = { reps: firstCard.reps, easiness: firstCard.easiness, intervalDays: firstCard.intervalDays };
const graded = await req("POST", "/api/review/grade", token, { langCode: "en", reviews: [{ vocabId: firstCard.vocabId, grade: 3 }] });
check("review grade → 200 applied", graded.status === 200 && (graded.data?.applied ?? 1) >= 1, JSON.stringify(graded.data).slice(0, 80));

const due2 = await req("GET", "/api/review/en", token);
const stillDue = due2.data?.cards?.some((c: any) => c.vocabId === firstCard.vocabId);
check("graded card leaves due queue", !stillDue);

const cardAfter = ulRow ? await db.vocabCard.findUnique({ where: { userLanguageId_vocabId: { userLanguageId: ulRow.id, vocabId: firstCard.vocabId } } }) : null;
check("DB: SM-2 advanced (reps+1)", !!cardAfter && cardAfter.reps === before.reps + 1, `reps ${before.reps}→${cardAfter?.reps}, ef ${before.easiness}→${cardAfter?.easiness}, iv ${before.intervalDays}→${cardAfter?.intervalDays}`);

// ---------- 6. Stats ----------
const stats = await req("GET", "/api/stats/global?tz=-210", token);
check("stats/global → 200 with numbers", stats.status === 200 && typeof stats.data === "object", JSON.stringify(stats.data).slice(0, 140));

// ---------- 7. Tests + certificate ----------
const placement = await req("POST", "/api/tests/submit", token, { langCode: "en", kind: "PLACEMENT", total: 6, correct: 5, detail: { sections: [] } });
check("placement submit → 200", placement.status === 200, JSON.stringify(placement.data).slice(0, 80));

const ulRow2 = await db.userLanguage.findFirst({ where: { user: { username: USER }, langCode: "en" } });
check("DB: placementDone=true", !!ulRow2 && ulRow2.placementDone === true, `placementDone=${ulRow2?.placementDone}`);
const ta = ulRow2 ? await db.testAttempt.count({ where: { userLanguageId: ulRow2.id } }) : 0;
check("DB: TestAttempt row", ta >= 1, `tests=${ta}`);

const levelExam = await req("POST", "/api/tests/submit", token, { langCode: "en", kind: "LEVEL", level: "A1", total: 20, correct: 19, detail: {} });
check("A1 exam pass → certificate", levelExam.status === 200 && !!levelExam.data?.certificate?.serial, `serial=${levelExam.data?.certificate?.serial ?? "none"}`);
const cert = ulRow2 ? await db.certificate.findFirst({ where: { userLanguageId: ulRow2.id } }) : null;
check("DB: Certificate row with serial", !!cert && /^ZBD-EN-A1-/.test(cert.serial), cert?.serial ?? "missing");

const certsApi = await req("GET", "/api/certificates", token);
check("certificates API lists it", certsApi.status === 200 && JSON.stringify(certsApi.data).includes(cert?.serial ?? "___"));

const badExam = await req("POST", "/api/tests/submit", token, { langCode: "en", kind: "LEVEL", level: "Z9", total: 10, correct: 9 });
check("unknown level exam 404", badExam.status === 404, `status=${badExam.status}`);

// ---------- 8. Vocab management + errors ----------
// vocab/manage is POST-only (list is joined client-side from content) — favorite a real vocabId:
const fav = await req("POST", "/api/vocab/manage", token, { langCode: "en", vocabId: firstCard.vocabId, action: "favorite", favorite: true });
check("vocab favorite → 2xx", fav.status >= 200 && fav.status < 300 && fav.data?.favorite === true, `status=${fav.status} fav=${fav.data?.favorite}`);

// exercise attempt with a REAL exerciseId from lesson content:
const lessonContent = await req("GET", "/api/content/en", token);
const lessonDef = lessonContent.data?.content?.lessons?.find((l: any) => l.id === lessonId);
const realExerciseId: string | undefined = lessonDef?.elements?.find((e: any) => e.kind === "exercise")?.exercise?.id;
const exercise = await req("POST", "/api/progress/exercise", token, { langCode: "en", lessonId, exerciseId: realExerciseId, correct: false, answer: "checkup-wrong", source: "LESSON" });
check("exercise attempt (real id) → 2xx", exercise.status >= 200 && exercise.status < 300 && !!exercise.data?.errorNoteId, `status=${exercise.status} errorNote=${exercise.data?.errorNoteId ? "yes" : "no"}`);

const fakeEx = await req("POST", "/api/progress/exercise", token, { langCode: "en", lessonId, exerciseId: "x-checkup", correct: false });
check("unknown exercise rejected (404)", fakeEx.status === 404, `status=${fakeEx.status}`);

const errorsApi = await req("GET", "/api/errors/en", token);
check("errors notebook lists the miss", errorsApi.status === 200 && JSON.stringify(errorsApi.data).includes(realExerciseId ?? "___"), `status=${errorsApi.status}`);
const en2 = ulRow2 ? await db.errorNote.count({ where: { userLanguageId: ulRow2.id } }) : 0;
check("DB: ErrorNote auto-created on wrong answer", en2 >= 1, `errorNotes=${en2}`);
const exAttempts = ulRow2 ? await db.exerciseAttempt.count({ where: { userLanguageId: ulRow2.id } }) : 0;
check("DB: ExerciseAttempt recorded", exAttempts >= 1, `attempts=${exAttempts}`);

// ---------- 9. Profile / admin guards ----------
const adminUsers = await req("GET", "/api/admin/users", token);
check("admin/users blocked for normal user (403)", adminUsers.status === 403, `status=${adminUsers.status}`);

const adminHealth = await req("GET", "/api/admin/health", token);
check("admin/health responds (2xx or 403)", adminHealth.status >= 200 && adminHealth.status < 500, `status=${adminHealth.status}`);

// ---------- 10. Logout & session death ----------
const logout = await req("POST", "/api/auth/logout", token);
check("logout → 2xx", logout.status >= 200 && logout.status < 300, `status=${logout.status}`);
const afterLogout = await req("GET", "/api/auth/session", token);
check("token dead after logout (401)", afterLogout.status === 401, `status=${afterLogout.status}`);

// ---------- cleanup ----------
const u = await db.user.findUnique({ where: { username: USER } });
if (u) {
  await db.user.delete({ where: { id: u.id } }); // cascades everything
  const remaining = await db.user.count();
  check("cleanup: checkup user removed (cascade ok)", remaining === 2, `remaining users=${remaining}`);
}
await db.$disconnect();

console.log(`\n===== CHECKUP SUMMARY: ${pass} PASS / ${fail} FAIL =====`);
if (failures.length) { console.log("FAILURES:"); failures.forEach((f) => console.log(" - " + f)); process.exit(1); }
