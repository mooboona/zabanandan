// Adaptive spaced repetition — SM-2 variant (spec 11). Shared client+server.
// Grades: 0 = Again (forgot), 1 = Hard, 2 = Good, 3 = Easy.

export interface SrsState {
  reps: number;
  lapses: number;
  easiness: number; // >= 1.3
  intervalDays: number;
  dueAt: Date;
}

export type Grade = 0 | 1 | 2 | 3;

const MIN_EASINESS = 1.3;
const RELEARN_MINUTES = 10;

export function scheduleNext(
  prev: Pick<SrsState, "reps" | "lapses" | "easiness" | "intervalDays">,
  grade: Grade,
  now: Date = new Date(),
): SrsState {
  let { reps, lapses, easiness, intervalDays } = prev;

  if (grade === 0) {
    lapses += 1;
    reps = 0;
    easiness = Math.max(MIN_EASINESS, easiness - 0.2);
    intervalDays = 0;
    return {
      reps,
      lapses,
      easiness,
      intervalDays,
      dueAt: new Date(now.getTime() + RELEARN_MINUTES * 60 * 1000),
    };
  }

  const q = grade === 1 ? 3 : grade === 2 ? 4 : 5;
  easiness = Math.max(MIN_EASINESS, easiness + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));

  reps += 1;
  if (reps === 1) {
    intervalDays = grade === 1 ? 0.5 : 1;
  } else if (reps === 2) {
    intervalDays = grade === 1 ? 3 : 6;
  } else {
    const factor = grade === 1 ? 0.7 : grade === 3 ? easiness * 1.25 : easiness;
    intervalDays = Math.max(1, Math.round(intervalDays * factor * 10) / 10);
  }
  intervalDays = Math.min(intervalDays, 365);

  return {
    reps,
    lapses,
    easiness,
    intervalDays,
    dueAt: new Date(now.getTime() + intervalDays * 24 * 3600 * 1000),
  };
}

export function isDue(card: { dueAt: string | Date; inReview: boolean }, now: Date = new Date()): boolean {
  if (!card.inReview) return false;
  const d = typeof card.dueAt === "string" ? new Date(card.dueAt) : card.dueAt;
  return d <= now;
}
