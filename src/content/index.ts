// Content registry — all eight languages (spec 4). Adding a language later =
// adding one file + one entry here, no redesign required.
import type { LangCode, LanguageContent } from "@/lib/content/types";
import { LANG_ORDER } from "@/lib/content/types";
import fr from "./fr";
import en from "./en";
import es from "./es";
import tr from "./tr";
import ja from "./ja";
import ar from "./ar";
import zh from "./zh";
import ru from "./ru";

export { LANG_ORDER };
export const CONTENT: Record<LangCode, LanguageContent> = { fr, en, es, tr, ja, ar, zh, ru };

export function getContent(code: string): LanguageContent | null {
  return (CONTENT as Record<string, LanguageContent>)[code] ?? null;
}

export function getLesson(code: string, lessonId: string) {
  return getContent(code)?.lessons.find((l) => l.id === lessonId) ?? null;
}

export function getVocabEntry(code: string, vocabId: string) {
  return getContent(code)?.vocab.find((v) => v.id === vocabId) ?? null;
}

export function findExercise(code: string, exerciseId: string) {
  const c = getContent(code);
  if (!c) return null;
  for (const l of c.lessons) {
    for (const el of l.elements) {
      if (el.kind === "exercise" && el.exercise.id === exerciseId) return el.exercise;
    }
  }
  for (const ex of c.dialogExercises) if (ex.id === exerciseId) return ex;
  for (const sec of c.tests.levelExams.flatMap((lx) => lx.sections)) {
    const found = sec.exercises.find((e) => e.id === exerciseId);
    if (found) return found;
  }
  const p = c.tests.placement.items.find((e) => e.id === exerciseId);
  return p ?? null;
}

// Grading helpers -----------------------------------------------------------

function norm(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.,!?;:،؟.…]+$/g, "")
    .trim() // fix 14: stripping a trailing "." after a spaced tile ("yesterday .") left a trailing space → false negatives
    .replace(/[''`´]/g, "'");
}

export function normalizeArabic(s: string): string {
  return s
    .replace(/[\u064B-\u0652\u0670]/g, "") // tashkeel
    .replace(/\u0640/g, ""); // tatweel
}

export function checkAnswer(code: string, ex: { kind: string; id: string }, answer: unknown): boolean {
  switch (ex.kind) {
    case "multiple_choice":
    case "dialogue_complete": {
      const e = ex as unknown as { answerIndex: number };
      return typeof answer === "number" && answer === e.answerIndex;
    }
    case "fill_blank":
    case "translation":
    case "dictation": {
      const e = ex as unknown as { accepted: string[] };
      const a = norm(String(answer ?? ""));
      const aAr = normalizeArabic(a);
      return e.accepted.some((acc) => {
        const n = norm(acc);
        return n === a || normalizeArabic(n) === aAr;
      });
    }
    case "word_order": {
      const e = ex as unknown as { answer: string; altAccepted?: string[] };
      // fix 15: CJK answers have no internal spaces but tiles join with spaces —
      // compare whitespace-insensitively on BOTH sides (tile order still decides correctness).
      const a = norm(String(answer ?? "")).replace(/\s+/g, "");
      return [e.answer, ...(e.altAccepted ?? [])].some((acc) => norm(acc).replace(/\s+/g, "") === a);
    }
    case "error_detection": {
      const e = ex as unknown as { answerIndex: number };
      return typeof answer === "number" && answer === e.answerIndex;
    }
    case "matching": {
      const e = ex as unknown as { pairs: { a: string; b: string }[] };
      if (!Array.isArray(answer)) return false;
      // answer: array of chosen b-index per a-index
      const bs = e.pairs.map((p) => p.b);
      return e.pairs.every((p, i) => {
        const chosen = answer[i];
        return typeof chosen === "number" && bs[chosen] === p.b && e.pairs[chosen] && e.pairs[chosen].b === p.b && bs.indexOf(p.b) === chosen;
      });
    }
    case "open_writing": {
      // Learner self-assesses against criteria (spec 9) — the UI passes true/false.
      return answer === true;
    }
    default:
      return false;
  }
}
