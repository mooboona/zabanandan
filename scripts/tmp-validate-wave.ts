// Wave validator for A2 content files (pre-wiring).
// Automatically validates every src/content/<code>-a2.ts that exists for the codes listed below.
export {};
import { existsSync } from "node:fs";

const CODES = ["es", "tr", "ja", "ar", "zh", "ru"];

let pass = 0, fail = 0;
const failures: string[] = [];
function check(name: string, ok: boolean, detail?: string) {
  if (ok) { pass++; console.log(`PASS  ${name}${detail ? " — " + detail : ""}`); }
  else { fail++; failures.push(name + (detail ? " — " + detail : "")); console.log(`FAIL  ${name}${detail ? " — " + detail : ""}`); }
}

const EXPECTED_LESSON_IDS = (c: string) => {
  const ids: string[] = [`${c}-a2-m0-l0`];
  const dist: Record<number, number[]> = { 1: [1, 2, 3, 4], 2: [5, 6, 7], 3: [8, 9, 10], 4: [11, 12, 13], 5: [14, 15, 16], 6: [17, 18, 19], 7: [20, 21, 22], 8: [23, 24, 25], 9: [26, 27, 28, 29] };
  for (const [m, ls] of Object.entries(dist)) for (const l of ls) ids.push(`${c}-a2-m${m}-l${l}`);
  return ids;
};

let validated = 0;
for (const code of CODES) {
  const path = `src/content/${code}-a2.ts`;
  if (!existsSync(path)) continue;
  validated++;
  const mod: any = await import(`../src/content/${code}-a2`);
  const P = `${code}-a2`;
  const vocab = mod.a2Vocab ?? [];
  const modules = mod.a2Modules ?? [];
  const lessons = mod.a2Lessons ?? [];
  const dialogues = mod.a2Dialogues ?? [];
  const culture = mod.a2Culture ?? [];
  const exam = mod.a2LevelExam ?? null;

  const vocabIds = vocab.map((v: any) => v.id);
  check(`${P}: 90 unique vocab`, vocab.length === 90 && new Set(vocabIds).size === 90, `n=${vocab.length} uniq=${new Set(vocabIds).size}`);
  check(`${P}: vocab id pattern`, vocabIds.every((id: string) => new RegExp(`^${P}-w\\d{3}$`).test(id)));
  check(`${P}: 10 modules m0..m9, level A2`, modules.length === 10 && modules.every((m: any, i: number) => m.id === `${P}-m${i}` && m.level === "A2"), `n=${modules.length}`);

  const lessonIds = lessons.map((l: any) => l.id);
  const expected = EXPECTED_LESSON_IDS(code);
  check(`${P}: 30 lessons, exact id set`, lessonIds.length === 30 && new Set(lessonIds).size === 30 && expected.every((id: string) => lessonIds.includes(id)));

  const exIds: string[] = [];
  let exPerLesson = true;
  let allPromptFa = true;
  for (const l of lessons) {
    const exEls = (l.elements ?? []).filter((e: any) => e.kind === "exercise");
    if (exEls.length < 2) exPerLesson = false;
    for (const e of exEls) {
      if (e.exercise?.id) exIds.push(e.exercise.id);
      if (e.exercise && !e.exercise.promptFa) allPromptFa = false;
    }
  }
  check(`${P}: >=2 exercises per lesson`, exPerLesson);
  check(`${P}: exercise ids unique (${exIds.length})`, new Set(exIds).size === exIds.length && exIds.length >= 60);
  check(`${P}: every exercise has promptFa`, allPromptFa);

  const blob = JSON.stringify({ lessons, exam, dialogues });
  const missingVocab = [...new Set(blob.match(new RegExp(`${P}-w\\d{3}`, "g")) ?? [])].filter((id) => !vocabIds.includes(id));
  const dlgIds = dialogues.map((d: any) => d.id);
  const missingDlg = [...new Set(blob.match(new RegExp(`${code}-dlg-\\d{2}`, "g")) ?? [])].filter((id) => !dlgIds.includes(id));
  const culIds = culture.map((x: any) => x.id);
  const missingCul = [...new Set(blob.match(new RegExp(`${P}-cul-\\d{2}`, "g")) ?? [])].filter((id) => !culIds.includes(id));
  check(`${P}: referenced vocabIds resolve`, missingVocab.length === 0, missingVocab.slice(0, 4).join(","));
  check(`${P}: 2 dialogues dlg-04/05 + refs resolve`, dialogues.length === 2 && [`${code}-dlg-04`, `${code}-dlg-05`].every((id) => dlgIds.includes(id)) && missingDlg.length === 0, dlgIds.join(","));
  check(`${P}: 2 culture cul-01/02 + refs resolve`, culture.length === 2 && [`${P}-cul-01`, `${P}-cul-02`].every((id) => culIds.includes(id)) && missingCul.length === 0, culIds.join(","));

  const flat = modules.flatMap((m: any) => m.lessonIds ?? []);
  check(`${P}: module order covers 30 in sequence`, flat.length === 30 && flat.every((id: string, i: number) => id === expected[i]), `first=${flat[0] ?? "-"} last=${flat[flat.length - 1] ?? "-"} n=${flat.length}`);
  const modLessonOk = modules.every((m: any) => Array.isArray(m.lessonIds) && m.lessonIds.every((id: string) => lessonIds.includes(id)));
  check(`${P}: module.lessonIds consistent`, modLessonOk);

  check(`${P}: exam level A2 + passPercent 70`, !!exam && exam.level === "A2" && exam.passPercent === 70, exam ? `pass=${exam.passPercent}` : "missing");
  check(`${P}: exam id pattern present`, !!JSON.stringify(exam).match(new RegExp(`${P}-t-`, "g")));
}

if (validated === 0) { console.log("no a2 files found for codes:", CODES.join(",")); process.exit(1); }
console.log(`\n===== WAVE VALIDATION (${validated} files): ${pass} PASS / ${fail} FAIL =====`);
if (failures.length) { console.log("FAILURES:"); failures.forEach((f) => console.log(" - " + f)); process.exit(1); }
