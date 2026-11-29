#!/usr/bin/env bun
// Content integrity validator (dev-only): imports the typed content registry
// and checks referential integrity for one or all languages.
// Usage: bun scripts/validate-content.mjs [code]
import { CONTENT, LANG_ORDER } from "../src/content/index";
import type { Exercise } from "../src/lib/content/types";

const arg = process.argv[2];
const codes = arg ? [arg as keyof typeof CONTENT] : LANG_ORDER;

let failed = false;

for (const code of codes) {
  const c = (CONTENT as Record<string, (typeof CONTENT)[keyof typeof CONTENT]>)[code as string];
  if (!c) {
    console.error(`[${code}] FAIL: no content module`);
    failed = true;
    continue;
  }
  const errors: string[] = [];
  const warn: string[] = [];

  const lessonIds = new Set(c.lessons.map((l) => l.id));
  if (lessonIds.size !== c.lessons.length) errors.push("duplicate lesson ids");

  const vocabIds = new Set(c.vocab.map((v) => v.id));
  if (vocabIds.size !== c.vocab.length) errors.push("duplicate vocab ids");

  // lessons <-> modules
  const listed = new Set<string>();
  for (const mod of c.modules) {
    for (const lid of mod.lessonIds) {
      if (!lessonIds.has(lid)) errors.push(`module ${mod.id}: references missing lesson "${lid}"`);
      if (listed.has(lid)) errors.push(`lesson "${lid}" listed in two modules`);
      listed.add(lid);
    }
  }
  for (const l of c.lessons) {
    if (!listed.has(l.id)) errors.push(`lesson "${l.id}" not listed in any module`);
    if (l.module && !c.modules.some((m) => m.id === l.module)) errors.push(`lesson "${l.id}: module "${l.module}" has no module entry`);
    for (const v of l.vocabIds) {
      if (!vocabIds.has(v)) errors.push(`lesson "${l.id}": vocabId "${v}" missing from vocab[]`);
    }
    if (l.elements.length === 0) errors.push(`lesson "${l.id}": empty elements`);
    const exCount = l.elements.filter((e) => e.kind === "exercise").length;
    if (exCount < 2) errors.push(`lesson "${l.id}": only ${exCount} exercise(s)`);
  }

  // exercise id uniqueness (everywhere exercises live)
  const exIds = new Set<string>();
  const addEx = (ex: Exercise, where: string) => {
    if (exIds.has(ex.id)) errors.push(`duplicate exercise id "${ex.id}" (${where})`);
    exIds.add(ex.id);
    if (!ex.promptFa) errors.push(`exercise "${ex.id}" (${where}): missing promptFa`);
    if (!ex.explanationFa) warn.push(`exercise "${ex.id}" (${where}): no explanationFa`);
  };
  for (const l of c.lessons) {
    for (const el of l.elements) if (el.kind === "exercise") addEx(el.exercise, `lesson ${l.id}`);
  }
  for (const ex of c.dialogExercises) addEx(ex, "dialogExercises");
  for (const d of c.dialogues) {
    for (const id of d.exerciseIds) {
      if (!exIds.has(id)) warn.push(`dialogue ${d.id}: exercise "${id}" not found (must exist somewhere)`);
    }
  }
  for (const exam of c.tests.levelExams) {
    for (const sec of exam.sections) for (const ex of sec.exercises) addEx(ex, `exam ${exam.level}`);
  }
  for (const it of c.tests.placement.items) addEx(it, "placement");

  // culture ids unique
  const cul = new Set(c.culture.map((x) => x.id));
  if (cul.size !== c.culture.length) errors.push("duplicate culture ids");

  // vocab referenced by dialogs/lessons should exist (spot-check ids with w digits)
  const label = `[${code}]`;
  if (errors.length) {
    failed = true;
    console.error(`${label} FAIL (${c.lessons.length} lessons, ${c.vocab.length} vocab):`);
    for (const e of errors.slice(0, 40)) console.error("  - " + e);
    if (errors.length > 40) console.error(`  ...and ${errors.length - 40} more`);
  } else {
    console.log(`${label} OK (${c.lessons.length} lessons, ${c.vocab.length} vocab, ${exIds.size} exercises)${warn.length ? ` [${warn.length} warnings]` : ""}`);
  }
}

process.exit(failed ? 1 : 0);
