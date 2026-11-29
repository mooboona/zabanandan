"use client";

// Renders every supported exercise kind (spec 9) with immediate correction,
// Persian explanations, and honest self-assessment for open writing tasks.
import { useMemo, useState } from "react";
import { gradeAnswer, recordAttempt } from "@/lib/learn";
import { getDict, langDir } from "@/lib/i18n";
import { useApp } from "@/lib/store";
import type { Exercise } from "@/lib/content/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, RotateCcw, VolumeX } from "lucide-react";

export type AnswerResult = { correct: boolean; answer: unknown };

export default function ExerciseCard({
  exercise,
  lang,
  onAnswered,
  source = "LESSON",
  lessonId,
}: {
  exercise: Exercise;
  lang: string;
  onAnswered: (r: AnswerResult) => void;
  source?: "LESSON" | "REVIEW" | "TEST" | "PRACTICE";
  lessonId?: string | null;
}) {
  const { uiLang } = useApp();
  const t = getDict(uiLang);
  const [checked, setChecked] = useState<AnswerResult | null>(null);
  const [value, setValue] = useState("");
  const [choice, setChoice] = useState<number | null>(null);
  const [tiles, setTiles] = useState<number[]>([]);
  const [matchSel, setMatchSel] = useState<number | null>(null);
  const [matches, setMatches] = useState<Record<number, number>>({});
  const [revealed, setRevealed] = useState(false);
  const [shuffled] = useState(() => {
    // stable per-exercise shuffle for word tiles and matching B side
    const arr = exercise.kind === "word_order" ? exercise.words.map((_, i) => i) : [];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  });
  const [shuffledB] = useState(() => {
    if (exercise.kind !== "matching") return [];
    const arr = exercise.pairs.map((_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  });

  const answer: unknown = useMemo(() => {
    switch (exercise.kind) {
      case "multiple_choice":
      case "dialogue_complete":
      case "error_detection":
        return choice;
      case "word_order":
        return tiles.map((i) => exercise.words[i]).join(" ");
      case "matching":
        return exercise.pairs.map((_, i) => matches[i]);
      case "open_writing":
        return value === "__self_ok__";
      default:
        return value;
    }
  }, [exercise, choice, tiles, matches, value]);

  const canCheck = useMemo(() => {
    switch (exercise.kind) {
      case "multiple_choice":
      case "dialogue_complete":
      case "error_detection":
        return choice !== null;
      case "word_order":
        return tiles.length === exercise.words.length; // fix 12: was falling to default (value-based) so «بررسی» never enabled
      case "matching":
        return Object.keys(matches).length === exercise.pairs.length;
      case "open_writing":
        return revealed && (value === "__self_ok__" || value === "__self_partial__");
      case "dictation":
        return false; // honest skip: no audio in v1
      default:
        return value.trim().length > 0;
    }
  }, [exercise, choice, matches, tiles, value, revealed]);

  const check = async () => {
    const correct = gradeAnswer(exercise, answer);
    const result = { correct, answer };
    setChecked(result);
    void recordAttempt(lang, exercise, correct, answer, lessonId ?? null, source);
    onAnswered(result);
  };

  const dir = langDir(lang);
  const targetFontClass = lang === "ja" ? "font-ja" : lang === "zh" ? "font-zh" : lang === "ar" ? "font-ar" : "";

  const retry = () => {
    setChecked(null);
    setValue("");
    setChoice(null);
    setTiles([]);
    setMatches({});
    setMatchSel(null);
    setRevealed(false);
  };

  const header = (
    <div className="flex items-start justify-between gap-2">
      <p className="text-sm font-semibold leading-7">{exercise.promptFa}</p>
      <Badge variant="outline" className="text-[10px] shrink-0 mt-0.5">
        {t[`skillLabel${exercise.skill.charAt(0).toUpperCase()}${exercise.skill.slice(1)}` as keyof typeof t] ?? exercise.skill}
      </Badge>
    </div>
  );

  if (exercise.kind === "dictation") {
    return (
      <div className="rounded-xl border bg-card p-5 space-y-3 zbd-fade">
        {header}
        <div className="flex items-center gap-2 rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
          <VolumeX className="h-4 w-4 shrink-0" />
          <span>
            در این نسخه فایل صوتی پیش‌ضبط برای این تمرین در دسترس نیست؛ تمرین املا صادقانه رد می‌شود و به‌عنوان غلط ثبت نمی‌شود.
          </span>
        </div>
        <Button variant="outline" className="w-full" onClick={() => onAnswered({ correct: true, answer: "skipped" })}>
          {t.continueBtn}
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card p-5 space-y-4 zbd-fade">
      {header}

      {/* body per kind */}
      {exercise.kind === "multiple_choice" && (
        <div className="space-y-2">
          {exercise.question && (
            <p className={`text-lg font-bold ${targetFontClass}`} dir={dir}>
              {exercise.question}
            </p>
          )}
          {exercise.options.map((opt, i) => {
            const isAnswer = i === exercise.answerIndex;
            const isChosen = choice === i;
            return (
              <button
                key={i}
                disabled={!!checked}
                onClick={() => setChoice(i)}
                className={cn(
                  "w-full rounded-lg border px-4 py-3 text-start text-sm transition-colors",
                  checked
                    ? isAnswer
                      ? "border-emerald-500/60 bg-emerald-500/10"
                      : isChosen
                        ? "border-red-400/60 bg-red-400/10"
                        : "border-border opacity-60"
                    : isChosen
                      ? "border-ring bg-accent"
                      : "border-border hover:bg-muted",
                  targetFontClass,
                )}
                dir={dir}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {exercise.kind === "dialogue_complete" && (
        <div className="space-y-3">
          <div className="rounded-lg bg-muted/50 p-4 space-y-1.5">
            {exercise.dialogue.map((line, i) => (
              <p key={i} className={`text-sm ${i === exercise.blankIndex ? targetFontClass : targetFontClass}`} dir={dir}>
                <span className="font-bold me-2">{line.speaker}:</span>
                {i === exercise.blankIndex ? (
                  <span className="inline-block min-w-16 border-b-2 border-dashed border-ring px-2 text-center mx-1">
                    {choice !== null ? exercise.options[choice] : "___"}
                  </span>
                ) : (
                  line.text
                )}
              </p>
            ))}
          </div>
          {exercise.options.map((opt, i) => {
            const isAnswer = i === exercise.answerIndex;
            const isChosen = choice === i;
            return (
              <button
                key={i}
                disabled={!!checked}
                onClick={() => setChoice(i)}
                className={cn(
                  "w-full rounded-lg border px-4 py-3 text-start text-sm transition-colors",
                  checked
                    ? isAnswer
                      ? "border-emerald-500/60 bg-emerald-500/10"
                      : isChosen
                        ? "border-red-400/60 bg-red-400/10"
                        : "border-border opacity-60"
                    : isChosen
                      ? "border-ring bg-accent"
                      : "border-border hover:bg-muted",
                  targetFontClass,
                )}
                dir={dir}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}

      {exercise.kind === "error_detection" && (
        <div className="space-y-3">
          <p className={`text-base leading-8 ${targetFontClass}`} dir={dir}>
            {exercise.sentence}
          </p>
          <p className="text-xs text-muted-foreground">کدام بخش اشتباه است؟</p>
          <div className="flex flex-wrap gap-2">
            {exercise.options.map((opt, i) => {
              const isAnswer = i === exercise.answerIndex;
              const isChosen = choice === i;
              return (
                <button
                  key={i}
                  disabled={!!checked}
                  onClick={() => setChoice(i)}
                  className={cn(
                    "rounded-lg border px-3 py-2 text-sm transition-colors",
                    checked
                      ? isAnswer
                        ? "border-emerald-500/60 bg-emerald-500/10"
                        : isChosen
                          ? "border-red-400/60 bg-red-400/10"
                          : "border-border opacity-60"
                      : isChosen
                        ? "border-ring bg-accent"
                        : "border-border hover:bg-muted",
                    targetFontClass,
                  )}
                  dir={dir}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {exercise.kind === "fill_blank" && (
        <div className="space-y-3">
          <p className={`text-base leading-8 ${targetFontClass}`} dir={dir}>
            {partsBefore(exercise.sentence)}
            <span className="inline-block min-w-24 border-b-2 border-dashed border-ring px-2 text-center mx-1">
              {checked ? (exercise.accepted[0] ?? "") : value}
            </span>
            {partsAfter(exercise.sentence)}
          </p>
          {!checked && (
            <Input
              dir={dir}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={t.typeAnswer}
              className={targetFontClass}
              onKeyDown={(e) => e.key === "Enter" && canCheck && check()}
            />
          )}
          {exercise.hintFa && <p className="text-xs text-muted-foreground">{exercise.hintFa}</p>}
        </div>
      )}

      {exercise.kind === "translation" && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Badge variant="outline" className="text-[10px]">
              {exercise.direction === "to_fa" ? "به فارسی" : "به زبان هدف"}
            </Badge>
          </div>
          <p
            className={`text-base leading-8 rounded-lg bg-muted/50 p-3 ${exercise.direction === "to_fa" ? "" : targetFontClass}`}
            dir={exercise.direction === "to_fa" ? "rtl" : dir}
          >
            {exercise.source}
          </p>
          {!checked && (
            <Textarea
              dir={exercise.direction === "to_fa" ? "rtl" : dir}
              rows={2}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={t.typeAnswer}
              className={exercise.direction === "to_fa" ? "" : targetFontClass}
            />
          )}
        </div>
      )}

      {exercise.kind === "word_order" && (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">{exercise.taskFa}</p>
          <div className="min-h-12 rounded-lg border border-dashed border-border p-2 flex flex-wrap gap-1.5" dir={dir}>
            {tiles.map((ti) => (
              <button
                key={ti}
                disabled={!!checked}
                onClick={() => setTiles((prev) => prev.filter((x) => x !== ti))}
                className={cn(
                  "rounded-md bg-secondary px-2.5 py-1.5 text-sm font-medium",
                  targetFontClass,
                )}
                dir={dir}
              >
                {exercise.words[ti]}
              </button>
            ))}
          </div>
          {!checked && (
            <div className="flex flex-wrap gap-1.5">
              {shuffled.map((ti) =>
                tiles.includes(ti) ? null : (
                  <button
                    key={ti}
                    onClick={() => setTiles((prev) => [...prev, ti])}
                    className={cn("rounded-md border px-2.5 py-1.5 text-sm hover:bg-muted", targetFontClass)}
                    dir={dir}
                  >
                    {exercise.words[ti]}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      )}

      {exercise.kind === "matching" && (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">{t.matchPairs}</p>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-2">
              {exercise.pairs.map((p, i) => {
                const matchedB = matches[i];
                return (
                  <button
                    key={i}
                    disabled={!!checked || matchedB !== undefined}
                    onClick={() => setMatchSel(i)}
                    className={cn(
                      "w-full rounded-lg border px-3 py-2 text-start text-sm transition-colors",
                      matchedB !== undefined
                        ? "border-ring bg-accent/60"
                        : matchSel === i
                          ? "border-ring bg-accent"
                          : "border-border hover:bg-muted",
                      targetFontClass,
                    )}
                    dir={dir}
                  >
                    {p.a}
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              {shuffledB.map((bi) => {
                const takenBy = Object.entries(matches).find(([, b]) => b === bi)?.[0];
                return (
                  <button
                    key={bi}
                    disabled={!!checked || takenBy !== undefined}
                    onClick={() => {
                      if (matchSel === null) return;
                      setMatches((prev) => ({ ...prev, [matchSel]: bi }));
                      setMatchSel(null);
                    }}
                    className={cn(
                      "w-full rounded-lg border px-3 py-2 text-start text-xs transition-colors",
                      takenBy !== undefined ? "border-ring bg-accent/60" : "border-border hover:bg-muted",
                    )}
                  >
                    {exercise.pairs[bi].b}
                  </button>
                );
              })}
            </div>
          </div>
          {matchSel !== null && (
            <p className="text-[11px] text-muted-foreground">یک گزینه از ستون دوم انتخاب کنید</p>
          )}
        </div>
      )}

      {exercise.kind === "open_writing" && (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">{exercise.taskFa}</p>
          <Textarea
            rows={3}
            value={value}
            disabled={!!checked}
            onChange={(e) => setValue(e.target.value)}
            placeholder={t.typeAnswer}
          />
          {!revealed && value.trim().length > 1 && (
            <Button variant="ghost" size="sm" onClick={() => setRevealed(true)}>
              {t.showSample}
            </Button>
          )}
          {revealed && !checked && (
            <div className="rounded-lg bg-muted/50 p-3 space-y-2 text-xs">
              <p>
                <span className="text-muted-foreground">{t.lessonSummary}: </span>
                <span className={targetFontClass} dir={dir}>{exercise.sampleAnswer}</span>
              </p>
              <ul className="list-disc ps-5 space-y-1 text-muted-foreground">
                {exercise.criteriaFa.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
              <div className="flex gap-2 pt-1">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => setValue("__self_partial__")}>
                  {t.selfCheckPartial}
                </Button>
                <Button size="sm" className="flex-1" onClick={() => setValue("__self_ok__")}>
                  {t.selfCheckOk}
                </Button>
              </div>
            </div>
          )}
          <p className="text-[11px] text-muted-foreground">{t.openWriteHint}</p>
        </div>
      )}

      {/* check / result */}
      {!checked ? (
        <Button className="w-full min-h-11" disabled={!canCheck} onClick={check}>
          {t.check}
        </Button>
      ) : (
        <div
          className={cn(
            "rounded-lg p-4 space-y-2 zbd-fade",
            checked.correct ? "bg-emerald-500/10 border border-emerald-500/40" : "bg-red-500/10 border border-red-400/40",
          )}
        >
          <p className="flex items-center gap-2 text-sm font-bold">
            {checked.correct ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                {t.correct}
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-red-500" />
                {t.wrong}
              </>
            )}
          </p>
          {!checked.correct && (
            <p className="text-xs">
              <span className="text-muted-foreground">{t.correctAnswerWas}: </span>
              <span className={targetFontClass} dir={dir}>
                {correctAnswerText(exercise)}
              </span>
            </p>
          )}
          {exercise.explanationFa && (
            <p className="text-xs leading-6 text-muted-foreground">
              <span className="font-medium">{t.why} </span>
              {exercise.explanationFa}
            </p>
          )}
        </div>
      )}
      {checked && (
        <Button variant="ghost" size="sm" onClick={retry}>
          <RotateCcw className="h-3.5 w-3.5 me-1.5" />
          {t.tryAgain}
        </Button>
      )}
    </div>
  );
}

function partsBefore(sentence: string): string {
  const idx = sentence.indexOf("___");
  return idx >= 0 ? sentence.slice(0, idx) : sentence;
}
function partsAfter(sentence: string): string {
  const idx = sentence.indexOf("___");
  return idx >= 0 ? sentence.slice(idx + 3) : "";
}

function correctAnswerText(exercise: Exercise): string {
  switch (exercise.kind) {
    case "multiple_choice":
    case "dialogue_complete":
      return exercise.options[exercise.answerIndex];
    case "error_detection":
      return exercise.correction;
    case "fill_blank":
    case "translation":
      return exercise.accepted[0];
    case "word_order":
      return exercise.answer;
    case "matching":
      return "جفت‌های درست را ببینید";
    case "open_writing":
      return exercise.sampleAnswer;
    default:
      return "—";
  }
}
