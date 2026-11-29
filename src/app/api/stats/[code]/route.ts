// Per-language statistics + weekly/monthly reports (spec 17).
// Only computed from real recorded activity — never invented.
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/server/auth";
import { err, json, requireActiveUserLang } from "@/lib/server/api";
import { getContent } from "@/content";

const SKILL_LABELS: Record<string, string> = {
  vocabulary: "واژگان",
  grammar: "دستور زبان",
  listening: "شنیداری",
  reading: "خواندن",
  writing: "نوشتن",
  culture: "فرهنگ",
};

export async function GET(_req: Request, ctx: { params: Promise<{ code: string }> }) {
  const user = await getSessionUser();
  if (!user) return err("unauthenticated", 401);
  const { code } = await ctx.params;

  const guard = await requireActiveUserLang(user, code);
  if ("error" in guard) return guard.error;
  const { ul } = guard;

  const now = new Date();
  const since30 = new Date(now.getTime() - 30 * 24 * 3600 * 1000);
  const since7 = new Date(now.getTime() - 7 * 24 * 3600 * 1000);

  const [events, attempts, lessonProgress, testAttempts] = await Promise.all([
    db.activityEvent.findMany({ where: { userLanguageId: ul.id, createdAt: { gte: since30 } }, orderBy: { createdAt: "asc" } }),
    db.exerciseAttempt.findMany({ where: { userLanguageId: ul.id, createdAt: { gte: since30 } } }),
    db.lessonProgress.findMany({ where: { userLanguageId: ul.id }, orderBy: { updatedAt: "desc" } }),
    db.testAttempt.findMany({ where: { userLanguageId: ul.id }, orderBy: { createdAt: "desc" }, take: 50 }),
  ]);

  const content = getContent(code)!;
  const lessonTitle = new Map(content.lessons.map((l) => [l.id, l.title.fa]));

  // daily minutes for charts (last 30 days)
  const daily: { date: string; minutes: number }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 3600 * 1000);
    const key = d.toISOString().slice(0, 10);
    const minutes = events
      .filter((e) => e.createdAt.toISOString().slice(0, 10) === key)
      .reduce((s, e) => s + (e.minutes ?? 0), 0);
    daily.push({ date: key, minutes });
  }

  function summarize(days: number) {
    const since = new Date(now.getTime() - days * 24 * 3600 * 1000);
    const ev = events.filter((e) => e.createdAt >= since);
    const att = attempts.filter((a) => a.createdAt >= since);
    const minutes = ev.reduce((s, e) => s + (e.minutes ?? 0), 0);
    const lessonsCompleted = ev.filter((e) => e.kind === "LESSON_COMPLETED").length;
    const reviews = ev.filter((e) => e.kind === "REVIEW_DONE").reduce((s, e) => {
      try {
        return s + (JSON.parse(e.meta ?? "{}").count ?? 1);
      } catch {
        return s + 1;
      }
    }, 0);
    const tests = ev.filter((e) => e.kind === "TEST_DONE").length;

    // skill accuracy over the window (attempts with known skill via content)
    const bySkill: Record<string, { correct: number; total: number }> = {};
    for (const a of att) {
      let skill: string | null = null;
      outer: for (const l of content.lessons) {
        for (const el of l.elements) {
          if (el.kind === "exercise" && el.exercise.id === a.exerciseId) {
            skill = el.exercise.skill;
            break outer;
          }
        }
      }
      if (!skill) continue;
      bySkill[skill] ??= { correct: 0, total: 0 };
      bySkill[skill].total++;
      if (a.correct) bySkill[skill].correct++;
    }
    const skills = Object.entries(bySkill).map(([skill, v]) => ({
      skill,
      labelFa: SKILL_LABELS[skill] ?? skill,
      accuracy: Math.round((v.correct / v.total) * 100),
      total: v.total,
    }));
    const withData = skills.filter((s) => s.total >= 3);
    const strengths = [...withData].sort((a, b) => b.accuracy - a.accuracy).slice(0, 2);
    const weaknesses = [...withData].sort((a, b) => a.accuracy - b.accuracy).slice(0, 2);
    const focus = weaknesses[0]?.labelFa ?? null;

    return { days, minutes, lessonsCompleted, reviews, tests, skills, strengths, weaknesses, suggestedFocus: focus };
  }

  const weekly = summarize(7);
  const monthly = summarize(30);

  return json({
    daily,
    weekly,
    monthly,
    lessonHistory: lessonProgress.slice(0, 50).map((p) => ({
      lessonId: p.lessonId,
      titleFa: lessonTitle.get(p.lessonId) ?? p.lessonId,
      status: p.status,
      attempts: p.attempts,
      lastScore: p.lastScore,
      updatedAt: p.updatedAt,
    })),
    testHistory: testAttempts.map((t) => ({
      id: t.id,
      kind: t.kind,
      level: t.level,
      total: t.total,
      correct: t.correct,
      scorePercent: t.scorePercent,
      passed: t.passed,
      createdAt: t.createdAt,
    })),
    totals: {
      lessonsCompleted: lessonProgress.filter((p) => p.status === "COMPLETED").length,
      minutesAllTime: null, // computed on demand if needed
    },
  });
}
