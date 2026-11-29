"use client";

// Language environment (spec 4): fully independent per-language home with
// curriculum, review, dictionary, error notebook, tests, culture and history.
import { useEffect, useMemo, useState } from "react";
import { useApp, type LangTab } from "@/lib/store";
import { getDict, langDir } from "@/lib/i18n";
import { api } from "@/lib/client-api";
import { loadContent, loadProgress, saveProgress, saveCards, loadCards, type LocalCard } from "@/lib/offline";
import { isDue } from "@/lib/srs";
import type { LanguageContent, VocabEntry } from "@/lib/content/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import SpeakButton from "@/views/SpeakButton";
import {
  ArrowRight,
  ArrowLeft,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  Heart,
  Landmark,
  Layers,
  NotebookPen,
  Play,
  Search,
  Star,
  GraduationCap,
} from "lucide-react";
import HistoryTab from "@/views/HistoryTab";

export type ProgressData = {
  placementDone: boolean;
  status: string;
  lessons: { id: string; module: string; level: string; titleFa: string; status: string; attempts: number; lastScore: number | null }[];
  nextLesson: string | null;
  continueLesson: string | null;
  vocabCount: number;
  favoriteCount: number;
  errorCount: number;
  dueCards: number;
  dueErrors: number;
  certificates: { id: string; level: string; serial: string; issuedAt: string }[];
  cards?: LocalCard[];
};

export default function LanguageHome({ lang, tab }: { lang: string; tab: LangTab }) {
  const { uiLang, navigate, setCatalog, enrollments } = useApp();
  const t = getDict(uiLang);
  const [content, setContent] = useState<LanguageContent | null>(null);
  const [progress, setProgress] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProgress = async (code: string): Promise<ProgressData | null> => {
    try {
      const data = await api.progress<ProgressData>(code);
      saveProgress(code, data);
      return data as ProgressData;
    } catch {
      return loadProgress<ProgressData>(code);
    }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const [c, p] = await Promise.all([loadContent(lang), fetchProgress(lang)]);
      if (cancelled) return;
      setContent(c);
      setProgress(p);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
     
  }, [lang]);

  const refreshProgress = async () => {
    const p = await fetchProgress(lang);
    setProgress(p);
  };

  const meta = content?.meta;
  const dir = meta ? langDir(meta.code) : "ltr";
  const targetFontClass = meta?.code === "ja" ? "font-ja" : meta?.code === "zh" ? "font-zh" : meta?.code === "ar" ? "font-ar" : "";

  const tabs: { id: LangTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "learn", label: t.tabLearn, icon: BookOpen },
    { id: "review", label: t.tabReview, icon: GraduationCap },
    { id: "dictionary", label: t.tabDictionary, icon: BookMarked },
    { id: "errors", label: t.tabErrors, icon: NotebookPen },
    { id: "tests", label: t.tabTests, icon: ClipboardCheck },
    { id: "culture", label: t.tabCulture, icon: Landmark },
    { id: "history", label: t.tabHistory, icon: FlaskConical },
  ];

  if (loading || !content) {
    return (
      <div className="flex-1 w-full max-w-4xl mx-auto px-4 py-6 space-y-4">
        <Skeleton className="h-12 rounded-xl" />
        <Skeleton className="h-10 rounded-lg w-2/3" />
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b border-border/60">
        <div className="w-full max-w-4xl mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label={t.backToWelcome} onClick={() => navigate({ name: "dashboard" })}>
            {uiLang === "fa" ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
          </Button>
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white shrink-0"
            style={{ background: meta!.accent }}
            aria-hidden
          >
            {meta!.icon}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-sm leading-tight truncate">{meta!.originalName}</p>
            <p className="text-[11px] text-muted-foreground leading-tight">
              {meta!.faName} · {t.tutor}: {meta!.tutor.name}
            </p>
          </div>
          {progress && progress.dueCards > 0 && (
            <Badge variant="secondary" className="shrink-0">
              {t.dueToday}: {progress.dueCards}
            </Badge>
          )}
        </div>
        <nav className="w-full max-w-4xl mx-auto px-2 sm:px-4 pb-1.5 flex gap-1 overflow-x-auto" aria-label={t.curriculum}>
          {tabs.map((tb) => (
            <button
              key={tb.id}
              onClick={() => navigate({ name: "language", lang, tab: tb.id })}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                tab === tb.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
              }`}
              aria-current={tab === tb.id ? "page" : undefined}
            >
              <tb.icon className="h-3.5 w-3.5" />
              {tb.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="flex-1 w-full max-w-4xl mx-auto px-3 sm:px-4 py-5">
        {tab === "learn" && (
          <LearnTab content={content} progress={progress} lang={lang} onRefresh={refreshProgress} />
        )}
        {tab === "review" && <ReviewTab lang={lang} progress={progress} onRefresh={refreshProgress} />}
        {tab === "dictionary" && <DictionaryTab content={content} lang={lang} />}
        {tab === "errors" && <ErrorsTab lang={lang} progress={progress} />}
        {tab === "tests" && <TestsTab content={content} lang={lang} progress={progress} />}
        {tab === "culture" && <CultureTab content={content} />}
        {tab === "history" && <HistoryTab lang={lang} content={content} />}
      </div>
    </div>
  );
}

// ------------------------------- LEARN -------------------------------

function LearnTab({
  content,
  progress,
  lang,
  onRefresh,
}: {
  content: LanguageContent;
  progress: ProgressData | null;
  lang: string;
  onRefresh: () => Promise<void>;
}) {
  const { uiLang, navigate } = useApp();
  const t = getDict(uiLang);
  const [masteryOpen, setMasteryOpen] = useState<string | null>(null);

  const statusOf = (lessonId: string) => progress?.lessons.find((l) => l.id === lessonId)?.status ?? "NOT_STARTED";

  const availableLevels = content.meta.levels.filter((l) => l.available).map((l) => l.id);
  const visibleModules = content.modules.filter((m) => availableLevels.includes(m.level));

  const completedCount = progress?.lessons.filter((l) => l.status === "COMPLETED").length ?? 0;
  const totalLessons = content.lessons.length;

  return (
    <div className="space-y-5">
      {/* tutor intro */}
      <Card className="shadow-sm border-border/70">
        <CardContent className="p-5">
          <p className="text-sm leading-7 text-muted-foreground">{content.meta.tutor.faIntro}</p>
          <p className="mt-2 text-xs text-muted-foreground/80">{content.meta.tutor.styleFa}</p>
        </CardContent>
      </Card>

      {/* placement (optional, spec 10) */}
      {!progress?.placementDone && (
        <Card className="shadow-sm border-border/70">
          <CardContent className="p-5">
            <h3 className="font-semibold text-sm">{t.placementTest}</h3>
            <p className="mt-1.5 text-xs text-muted-foreground leading-6">{t.placementDesc}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">{content.tests.placement.noteFa}</p>
            <Button
              variant="outline"
              className="mt-3"
              onClick={() => navigate({ name: "test", lang, kind: "PLACEMENT" })}
            >
              {t.takePlacement}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* overall progress (not per-lesson percentages during lessons — only a calm overview, spec 18) */}
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <CheckCircle2 className="h-4 w-4 text-primary" />
        <span>
          {t.lessonsDone}: {completedCount}/{totalLessons}
        </span>
        <Progress value={totalLessons ? (completedCount / totalLessons) * 100 : 0} className="h-1.5 flex-1" />
      </div>

      {visibleModules.map((m) => (
        <section key={m.id}>
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-bold text-sm">{m.title.fa}</h3>
            <Badge variant="outline" className="text-[10px]">{m.level}</Badge>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{m.descriptionFa}</p>
          <div className="mt-3 space-y-2">
            {m.lessonIds.map((lid, idx) => {
              const lesson = content.lessons.find((l) => l.id === lid);
              if (!lesson) return null;
              const st = statusOf(lid);
              return (
                <Card key={lid} className="shadow-sm border-border/70">
                  <CardContent className="p-4 flex items-center gap-3">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                        st === "COMPLETED"
                          ? "bg-accent text-accent-foreground"
                          : st === "IN_PROGRESS"
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-muted text-muted-foreground"
                      }`}
                      aria-hidden
                    >
                      {st === "COMPLETED" ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{lesson.title.fa}</p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {lesson.objectivesFa[0]}
                        {lesson.estMinutes ? ` · ~${lesson.estMinutes} ${t.minutes}` : ""}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1 shrink-0">
                      <Button
                        size="sm"
                        variant={st === "COMPLETED" ? "outline" : "default"}
                        onClick={() => navigate({ name: "lesson", lang, lessonId: lid })}
                      >
                        <Play className="h-3.5 w-3.5 me-1.5" />
                        {st === "COMPLETED" ? t.reviewLesson : t.startLesson}
                      </Button>
                      {st === "COMPLETED" && (
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-7 text-[11px]"
                          onClick={() => setMasteryOpen(lid)}
                        >
                          {t.masterIt.split(":")[0]}
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      ))}

      {/* honestly unavailable levels (spec 4) */}
      {content.meta.levels.filter((l) => !l.available).length > 0 && (
        <Card className="border-dashed">
          <CardContent className="p-5">
            <h3 className="font-semibold text-sm text-muted-foreground">{t.inDevelopment}</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {content.meta.levels
                .filter((l) => !l.available)
                .map((l) => (
                  <Badge key={l.id} variant="outline" className="text-[10px] text-muted-foreground">
                    {l.label.fa}
                  </Badge>
                ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{t.comingSoon}</p>
          </CardContent>
        </Card>
      )}

      {/* mastery test dialog: a short placement-style test to skip completed material */}
      <Dialog open={!!masteryOpen} onOpenChange={(o) => !o && setMasteryOpen(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t.masterIt}</DialogTitle>
            <DialogDescription>{t.placementDesc}</DialogDescription>
          </DialogHeader>
          <Button
            className="w-full"
            onClick={() => {
              const lid = masteryOpen;
              setMasteryOpen(null);
              navigate({ name: "test", lang, kind: "PLACEMENT" });
              void lid;
            }}
          >
            {t.startTest}
          </Button>
        </DialogContent>
      </Dialog>
      {progress && <RefreshWatcher onRefresh={onRefresh} />}
    </div>
  );
}

function RefreshWatcher({ onRefresh }: { onRefresh: () => Promise<void> }) {
  useEffect(() => {
    void onRefresh();
     
  }, []);
  return null;
}

// ------------------------------- REVIEW -------------------------------

export function ReviewTab({
  lang,
  progress,
  onRefresh,
}: {
  lang: string;
  progress: ProgressData | null;
  onRefresh: () => Promise<void>;
}) {
  const { uiLang, navigate } = useApp();
  const t = getDict(uiLang);

  return (
    <div className="space-y-4">
      <Card className="shadow-sm border-border/70">
        <CardContent className="p-6 text-center">
          <GraduationCap className="h-8 w-8 mx-auto text-primary" aria-hidden />
          <p className="mt-2 text-3xl font-bold">{progress?.dueCards ?? 0}</p>
          <p className="text-xs text-muted-foreground">{t.cardsDue}</p>
          <Button
            className="mt-4 min-h-12 px-8"
            disabled={(progress?.dueCards ?? 0) === 0}
            onClick={() => navigate({ name: "review-session", lang })}
          >
            {t.reviewNow}
          </Button>
          {(progress?.dueCards ?? 0) === 0 && (
            <p className="mt-3 text-xs text-muted-foreground">{t.allCaughtUp}</p>
          )}
        </CardContent>
      </Card>
      <div className="grid grid-cols-2 gap-3">
        <Card className="shadow-sm border-border/70">
          <CardContent className="p-4 text-center">
            <Layers className="h-4 w-4 mx-auto text-primary" aria-hidden />
            <p className="mt-1 text-lg font-bold">{progress?.vocabCount ?? 0}</p>
            <p className="text-[11px] text-muted-foreground">{t.wordsLearned}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/70">
          <CardContent className="p-4 text-center">
            <Star className="h-4 w-4 mx-auto text-primary" aria-hidden />
            <p className="mt-1 text-lg font-bold">{progress?.favoriteCount ?? 0}</p>
            <p className="text-[11px] text-muted-foreground">{t.favoritesTitle}</p>
          </CardContent>
        </Card>
      </div>
      <p className="text-[11px] text-muted-foreground leading-5">
        {t.tabReview}: {t.welcomeFeature2Body}
      </p>
      {progress && <RefreshWatcher onRefresh={onRefresh} />}
    </div>
  );
}

// ------------------------------- DICTIONARY -------------------------------

function DictionaryTab({ content, lang }: { content: LanguageContent; lang: string }) {
  const { uiLang } = useApp();
  const t = getDict(uiLang);
  const [query, setQuery] = useState("");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [cards, setCards] = useState<LocalCard[]>(() => loadCards(lang) ?? []);
  const [selected, setSelected] = useState<VocabEntry | null>(null);
  const dir = langDir(content.meta.code);
  const targetFontClass = content.meta.code === "ja" ? "font-ja" : content.meta.code === "zh" ? "font-zh" : content.meta.code === "ar" ? "font-ar" : "";

  const cardFor = (vocabId: string) => cards.find((c) => c.vocabId === vocabId);

  const toggle = async (vocabId: string, action: "favorite" | "toggle-review") => {
    // optimistic
    setCards((prev) => {
      const existing = prev.find((c) => c.vocabId === vocabId);
      if (!existing) {
        return [
          ...prev,
          {
            vocabId,
            favorite: action === "favorite",
            inReview: action === "toggle-review",
            reps: 0,
            lapses: 0,
            easiness: 2.5,
            intervalDays: 0,
            dueAt: new Date().toISOString(),
          },
        ];
      }
      return prev.map((c) =>
        c.vocabId === vocabId
          ? action === "favorite"
            ? { ...c, favorite: !c.favorite }
            : { ...c, inReview: !c.inReview }
          : c,
      );
    });
    try {
      await api.vocabManage(lang, { action, vocabId });
    } catch {
      toast.error(t.errGeneric);
    }
  };

  const q = query.trim().toLowerCase();
  const results = content.vocab.filter((v) => {
    if (onlyFavorites && !cardFor(v.id)?.favorite) return false;
    if (!q) return true;
    return (
      v.term.toLowerCase().includes(q) ||
      v.meaningFa.includes(q) ||
      (v.pronunciation ?? "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchVocab} className="ps-9" />
        </div>
        <Button
          variant={onlyFavorites ? "default" : "outline"}
          size="icon"
          aria-label={t.favoritesTitle}
          onClick={() => setOnlyFavorites((v) => !v)}
        >
          <Heart className={`h-4 w-4 ${onlyFavorites ? "fill-current" : ""}`} />
        </Button>
      </div>

      {results.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-10">{t.noResults}</p>
      ) : (
        <ScrollArea className="h-[calc(100dvh-320px)] min-h-64">
          <div className="space-y-2 pe-2">
            {results.map((v) => {
              const card = cardFor(v.id);
              return (
                <Card key={v.id} className="shadow-sm border-border/70">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <button className="text-start min-w-0 flex-1" onClick={() => setSelected(v)}>
                        <p className={`font-bold text-base ${targetFontClass}`} dir={dir}>
                          {v.term}
                        </p>
                        {v.pronunciation && (
                          <p className="text-[11px] text-muted-foreground mt-0.5" dir="ltr">
                            {v.pronunciation}
                          </p>
                        )}
                        <p className="text-sm mt-1">{v.meaningFa}</p>
                        {v.pos && <Badge variant="outline" className="mt-1.5 text-[10px]">{v.pos}</Badge>}
                      </button>
                      <div className="flex flex-col gap-1 shrink-0">
                        <SpeakButton lang={lang} text={v.term} />
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label={card?.favorite ? t.removeFavorite : t.addFavorite}
                          onClick={() => toggle(v.id, "favorite")}
                        >
                          <Star className={`h-4 w-4 ${card?.favorite ? "fill-amber-400 text-amber-400" : ""}`} />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label={card?.inReview ? t.removedFromReview : t.addToReview}
                          onClick={() => toggle(v.id, "toggle-review")}
                        >
                          <Layers className={`h-4 w-4 ${card?.inReview ? "text-primary" : ""}`} />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </ScrollArea>
      )}

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-md">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className={`${targetFontClass} flex items-center gap-2`} dir={dir}>
                  <span>{selected.term}</span>
                  <SpeakButton lang={lang} text={selected.term} />
                </DialogTitle>
                <DialogDescription>{selected.meaningFa}</DialogDescription>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                {selected.pronunciation && (
                  <p className="text-xs text-muted-foreground" dir="ltr">
                    {selected.pronunciation}
                  </p>
                )}
                {selected.example && (
                  <div className="rounded-lg bg-muted/60 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`font-medium ${targetFontClass}`} dir={dir}>
                        {selected.example.text}
                      </p>
                      <SpeakButton lang={lang} text={selected.example.text} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{selected.example.fa}</p>
                  </div>
                )}
                {selected.noteFa && <p className="text-xs leading-6 text-muted-foreground">{selected.noteFa}</p>}
                {selected.synonyms && selected.synonyms.length > 0 && (
                  <p className="text-xs">
                    <span className="text-muted-foreground">مترادف: </span>
                    <span className={targetFontClass} dir={dir}>{selected.synonyms.join("، ")}</span>
                  </p>
                )}
                {selected.antonyms && selected.antonyms.length > 0 && (
                  <p className="text-xs">
                    <span className="text-muted-foreground">متضاد: </span>
                    <span className={targetFontClass} dir={dir}>{selected.antonyms.join("، ")}</span>
                  </p>
                )}
                {selected.related && selected.related.length > 0 && (
                  <p className="text-xs">
                    <span className="text-muted-foreground">مرتبط: </span>
                    <span className={targetFontClass} dir={dir}>{selected.related.join("، ")}</span>
                  </p>
                )}
                <div className="flex gap-2 pt-1">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => toggle(selected.id, "favorite")}
                  >
                    <Star className={`h-4 w-4 me-1.5 ${cardFor(selected.id)?.favorite ? "fill-amber-400 text-amber-400" : ""}`} />
                    {cardFor(selected.id)?.favorite ? t.removeFavorite : t.addFavorite}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => toggle(selected.id, "toggle-review")}
                  >
                    <Layers className="h-4 w-4 me-1.5" />
                    {cardFor(selected.id)?.inReview ? t.removedFromReview : t.addToReview}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ------------------------------- ERRORS -------------------------------

function ErrorsTab({ lang, progress }: { lang: string; progress: ProgressData | null }) {
  const { uiLang, navigate } = useApp();
  const t = getDict(uiLang);

  return (
    <div className="space-y-4">
      <Card className="shadow-sm border-border/70">
        <CardContent className="p-6 text-center">
          <NotebookPen className="h-8 w-8 mx-auto text-primary" aria-hidden />
          <p className="mt-2 text-3xl font-bold">{progress?.errorCount ?? 0}</p>
          <p className="text-xs text-muted-foreground">{t.tabErrors}</p>
          <Button
            className="mt-4 min-h-12 px-8"
            variant="outline"
            disabled={(progress?.errorCount ?? 0) === 0}
            onClick={() => navigate({ name: "error-practice", lang })}
          >
            {t.practiceErrors}
          </Button>
        </CardContent>
      </Card>
      <p className="text-[11px] text-muted-foreground leading-5">{t.welcomeFeature3Body}</p>
    </div>
  );
}

// ------------------------------- TESTS -------------------------------

function TestsTab({
  content,
  lang,
  progress,
}: {
  content: LanguageContent;
  lang: string;
  progress: ProgressData | null;
}) {
  const { uiLang, navigate } = useApp();
  const t = getDict(uiLang);
  const availableLevels = content.meta.levels.filter((l) => l.available).map((l) => l.id);
  const exams = content.tests.levelExams.filter((e) => availableLevels.includes(e.level));

  return (
    <div className="space-y-4">
      {!progress?.placementDone && (
        <Card className="shadow-sm border-border/70">
          <CardContent className="p-5">
            <h3 className="font-semibold text-sm">{t.placementTest}</h3>
            <p className="mt-1.5 text-xs text-muted-foreground leading-6">{t.placementDesc}</p>
            <Button variant="outline" className="mt-3" onClick={() => navigate({ name: "test", lang, kind: "PLACEMENT" })}>
              {t.takePlacement}
            </Button>
          </CardContent>
        </Card>
      )}

      {exams.map((exam) => {
        const cert = progress?.certificates.find((c) => c.level === exam.level);
        return (
          <Card key={exam.level} className="shadow-sm border-border/70">
            <CardContent className="p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-sm">
                  {t.levelExam} — {content.meta.levels.find((l) => l.id === exam.level)?.label.fa ?? exam.level}
                </h3>
                <Badge variant="outline" className="text-[10px]">
                  {exam.passPercent}%
                </Badge>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                {exam.sections
                  .map((s) => t[`skillLabel${s.skill.charAt(0).toUpperCase()}${s.skill.slice(1)}` as keyof typeof t] ?? s.skill)
                  .join(" · ")}
              </p>
              {cert && (
                <p className="mt-2 text-xs text-accent-foreground flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {t.certificateEarned} — {t.certSerial}: <span dir="ltr">{cert.serial}</span>
                </p>
              )}
              <Button
                variant={cert ? "outline" : "default"}
                className="mt-3"
                onClick={() => navigate({ name: "test", lang, kind: "LEVEL", level: exam.level })}
              >
                {cert ? t.retake : t.startTest}
              </Button>
            </CardContent>
          </Card>
        );
      })}

      <p className="text-[11px] text-muted-foreground leading-5">{t.certificateNote}</p>
    </div>
  );
}

// ------------------------------- CULTURE -------------------------------

function CultureTab({ content }: { content: LanguageContent }) {
  const { uiLang } = useApp();
  const t = getDict(uiLang);
  return (
    <div className="space-y-3">
      <p className="text-xs text-muted-foreground">{t.cultureIntro}</p>
      <Accordion type="multiple" className="space-y-2">
        {content.culture.map((c) => (
          <AccordionItem key={c.id} value={c.id} className="border-border/70 rounded-xl border bg-card px-4">
            <AccordionTrigger className="text-sm font-semibold no-underline">
              <span className="flex items-center gap-2">
                <Landmark className="h-4 w-4 text-primary" />
                {c.titleFa}
              </span>
            </AccordionTrigger>
            <AccordionContent className="text-xs leading-7 text-muted-foreground">{c.bodyFa}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
