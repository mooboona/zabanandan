// A2-wave E2E for arbitrary languages. Usage: bun scripts/tmp-a2-e2e.ts es tr
export {};
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();
const BASE = "http://localhost:3000";
const LANGS = (process.argv.slice(2).length ? process.argv.slice(2) : ["en"]) as ("en" | "fr" | "es" | "tr" | "ja" | "ar" | "zh" | "ru")[];
const USER = "a2e2_" + Date.now().toString(36).slice(-5);

let pass = 0, fail = 0;
const failures: string[] = [];
function check(name: string, ok: boolean, detail?: string) {
  if (ok) { pass++; console.log(`PASS  ${name}${detail ? " — " + detail : ""}`); }
  else { fail++; failures.push(name + (detail ? " — " + detail : "")); console.log(`FAIL  ${name}${detail ? " — " + detail : ""}`); }
}
async function req(method: string, path: string, token?: string, body?: unknown) {
  const res = await fetch(BASE + path, {
    method,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  let data: any = null;
  try { data = await res.json(); } catch { /* noop */ }
  return { status: res.status, data };
}

const TOKEN: string = (await req("POST", "/api/auth/register", undefined, { username: USER })).data?.token;
check("register temp user", !!TOKEN);
const walked: string[] = [];
for (const lang of LANGS) {
  const UP = lang.toUpperCase();
  await req("POST", "/api/languages/enroll", TOKEN, { langCode: lang });
  const c = await req("GET", `/api/content/${lang}`, TOKEN);
  const lessons = c.data?.content?.lessons ?? [];
  const a2 = lessons.filter((l: any) => l.id.startsWith(`${lang}-a2-`));
  check(`${lang}: 60 lessons / 30 A2`, lessons.length === 60 && a2.length === 30, `total=${lessons.length} a2=${a2.length}`);
  const levelExamsRaw = c.data?.content?.tests?.levelExams ?? [];
  const levelExams: any[] = Array.isArray(levelExamsRaw) ? levelExamsRaw : Object.values(levelExamsRaw);
  check(`${lang}: A2 exam registered`, levelExams.some((e: any) => e?.level === "A2"), `exams=${levelExams.map((e: any) => e?.level).join(",")}`);

  const lessonId = `${lang}-a2-m0-l0`;
  walked.push(lessonId);
  const def = lessons.find((l: any) => l.id === lessonId);
  const ex = def?.elements?.filter((e: any) => e.kind === "exercise")[1]?.exercise ?? def?.elements?.find((e: any) => e.kind === "exercise")?.exercise;
  const done = await req("POST", "/api/progress/lesson", TOKEN, { langCode: lang, lessonId, completed: true, scorePercent: 90, minutes: 5 });
  check(`${lang}: complete ${lessonId}`, done.status === 200, `status=${done.status}`);
  if (ex?.id) {
    const att = await req("POST", "/api/progress/exercise", TOKEN, { langCode: lang, lessonId, exerciseId: ex.id, correct: false, answer: "e2e", source: "LESSON" });
    check(`${lang}: A2 exercise attempt → ErrorNote`, att.status >= 200 && att.status < 300 && !!att.data?.errorNoteId, `status=${att.status}`);
  }
  const due = await req("GET", `/api/review/${lang}`, TOKEN);
  const hasA2 = (due.data?.cards ?? []).some((card: any) => String(card.vocabId).startsWith(`${lang}-a2-`));
  check(`${lang}: A2 vocab in SRS queue`, due.status === 200 && hasA2, `due=${due.data?.cards?.length}`);
  const exam = await req("POST", "/api/tests/submit", TOKEN, { langCode: lang, kind: "LEVEL", level: "A2", total: 20, correct: 18, detail: {} });
  check(`${lang}: A2 exam → certificate`, exam.status === 200 && new RegExp(`^ZBD-${UP}-A2-`).test(exam.data?.certificate?.serial ?? ""), `serial=${exam.data?.certificate?.serial ?? "none"}`);
}

// DB source of truth
const u = await db.user.findUnique({ where: { username: USER } });
const uls = await db.userLanguage.findMany({ where: { userId: u?.id } });
check("DB: UserLanguage rows", uls.length === LANGS.length, `rows=${uls.length} expected=${LANGS.length}`);
for (let i = 0; i < LANGS.length; i++) {
  const lang = LANGS[i];
  const ul = uls.find((x) => x.langCode === lang);
  if (!ul) { check(`DB ${lang}`, false, "missing"); continue; }
  const lp = await db.lessonProgress.findUnique({ where: { userLanguageId_lessonId: { userLanguageId: ul.id, lessonId: walked[i] } } });
  check(`DB ${lang}: LessonProgress COMPLETED`, !!lp && lp.status === "COMPLETED" && (lp.lastScore ?? 0) >= 90);
  const cards = await db.vocabCard.count({ where: { userLanguageId: ul.id, vocabId: { startsWith: `${lang}-a2-` } } });
  check(`DB ${lang}: A2 VocabCards`, cards > 0, `cards=${cards}`);
  const ta = await db.testAttempt.count({ where: { userLanguageId: ul.id, kind: "LEVEL", level: "A2" } });
  check(`DB ${lang}: A2 TestAttempt`, ta >= 1);
  const cert = await db.certificate.findFirst({ where: { userLanguageId: ul.id, level: "A2" } });
  check(`DB ${lang}: A2 Certificate`, !!cert && new RegExp(`^ZBD-${lang.toUpperCase()}-A2-`).test(cert.serial), cert?.serial ?? "missing");
}

if (u) {
  await db.user.delete({ where: { id: u.id } });
  const remaining = await db.user.count();
  check("cleanup", remaining === 2, `remaining=${remaining}`);
}
await db.$disconnect();
console.log(`\n===== A2 E2E (${LANGS.join("+")}): ${pass} PASS / ${fail} FAIL =====`);
if (failures.length) { console.log("FAILURES:"); failures.forEach((f) => console.log(" - " + f)); process.exit(1); }
