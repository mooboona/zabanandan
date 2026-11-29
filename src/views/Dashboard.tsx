"use client";

// Dashboard (spec 16): language cards ordered by recent activity, global stats,
// continue-learning actions. Honest statistics only (spec 17).
import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { getDict, getDict as _gd } from "@/lib/i18n";
import { api } from "@/lib/client-api";
import { Logo } from "@/views/Logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { BookOpen, GraduationCap, Layers, Play, Plus, Timer, UserRound, ShieldCheck, RefreshCcw, Flame } from "lucide-react";

type GlobalStats = {
  streakDays?: number; // computed by server using the client's tz (honest local days)
  languages: {
    langCode: string;
    status: string;
    lessonsCompleted: number;
    vocabCount: number;
    dueCount: number;
    minutesThisWeek: number;
    lastActivity: string;
  }[];
};

export default function Dashboard() {
  const { uiLang, user, catalog, enrollments, navigate, setUser } = useApp();
  const t = getDict(uiLang);
  const [stats, setStats] = useState<GlobalStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const [s, langs] = await Promise.all([api.statsGlobal(), api.languages()]);
      setStats(s);
      // keep the store in sync (enrollments may have changed elsewhere)
      useApp.getState().setCatalog(langs.catalog, langs.enrollments);
    } catch {
      /* offline: cards render without live counters */
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const statFor = (code: string) => stats?.languages.find((l) => l.langCode === code);

  const active = enrollments.filter((e) => e.status === "ACTIVE");
  const paused = enrollments.filter((e) => e.status === "PAUSED");
  const removed = enrollments.filter((e) => e.status === "REMOVED");

  const ordered = [...active].sort((a, b) => {
    const la = statFor(a.langCode)?.lastActivity ?? a.createdAt;
    const lb = statFor(b.langCode)?.lastActivity ?? b.createdAt;
    return new Date(lb).getTime() - new Date(la).getTime();
  });

  const availableToAdd = catalog.filter(
    (c) => !enrollments.some((e) => e.langCode === c.code && e.status !== "REMOVED"),
  );
  const reActivatable = [...paused, ...removed];

  const enroll = async (code: string) => {
    try {
      await api.enroll(code);
      const { catalog: c, enrollments: e } = await api.languages();
      useApp.getState().setCatalog(c, e);
      setAdding(false);
      toast.success(catalog.find((x) => x.code === code)?.faName ?? code);
      load();
    } catch {
      toast.error(t.errGeneric);
    }
  };

  const reactivate = async (code: string) => {
    try {
      await api.manageLanguage(code, "reactivate");
      const { catalog: c, enrollments: e } = await api.languages();
      useApp.getState().setCatalog(c, e);
      load();
    } catch {
      toast.error(t.errGeneric);
    }
  };

  const totalDue = stats?.languages.reduce((s, l) => s + l.dueCount, 0) ?? 0;
  const totalMinutes = stats?.languages.reduce((s, l) => s + l.minutesThisWeek, 0) ?? 0;

  return (
    <div className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Logo className="h-10 w-10" />
          <div>
            <h1 className="font-bold text-lg leading-tight">
              {t.goodToSeeYou}{user?.displayName ? `، ${user.displayName}` : ""}
            </h1>
            <p className="text-xs text-muted-foreground">
              {(stats?.streakDays ?? 0) >= 1 ? (
                <span className="inline-flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-amber-500" aria-hidden />
                  {t.streakDays}: {stats?.streakDays} {t.dayUnit}
                </span>
              ) : (
                t.streakNone
              )}
            </p>
          </div>
        </div>
        <nav className="flex items-center gap-1" aria-label={t.profileTitle}>
          <Button variant="ghost" size="icon" aria-label={t.replayTour} onClick={() => navigate({ name: "onboarding" })}>
            <RefreshCcw className="h-4 w-4" />
          </Button>
          {user?.role === "ADMIN" && (
            <Button variant="ghost" size="icon" aria-label={t.navAdmin} onClick={() => navigate({ name: "admin" })}>
              <ShieldCheck className="h-4 w-4" />
            </Button>
          )}
          <Button variant="ghost" size="icon" aria-label={t.navProfile} onClick={() => navigate({ name: "profile" })}>
            <UserRound className="h-4 w-4" />
          </Button>
        </nav>
      </header>

      {/* global strip */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        <Card className="shadow-sm border-border/70">
          <CardContent className="p-4 text-center">
            <Layers className="h-4 w-4 mx-auto text-primary" aria-hidden />
            <p className="mt-1 text-xl font-bold">{totalDue}</p>
            <p className="text-[11px] text-muted-foreground">{t.dueToday}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/70">
          <CardContent className="p-4 text-center">
            <Timer className="h-4 w-4 mx-auto text-primary" aria-hidden />
            <p className="mt-1 text-xl font-bold">{totalMinutes}</p>
            <p className="text-[11px] text-muted-foreground">{t.weeklyMinutes}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/70">
          <CardContent className="p-4 text-center">
            <BookOpen className="h-4 w-4 mx-auto text-primary" aria-hidden />
            <p className="mt-1 text-xl font-bold">{active.length}</p>
            <p className="text-[11px] text-muted-foreground">{t.yourLanguages}</p>
          </CardContent>
        </Card>
      </div>

      {totalDue > 0 && (
        <Button
          className="mt-4 w-full min-h-12"
          onClick={() => {
            const first = stats?.languages.filter((l) => l.dueCount > 0)[0];
            if (first) navigate({ name: "review-session", lang: first.langCode });
          }}
        >
          <GraduationCap className="h-5 w-5 me-2" />
          {t.reviewNow} ({totalDue})
        </Button>
      )}

      {/* language cards */}
      <h2 className="mt-7 mb-3 font-semibold text-sm text-muted-foreground">{t.yourLanguages}</h2>
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[0, 1].map((i) => (
            <Skeleton key={i} className="h-36 rounded-xl" />
          ))}
        </div>
      ) : ordered.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="p-8 text-center text-sm text-muted-foreground">
            {t.addLanguage}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {ordered.map((e) => {
            const meta = catalog.find((c) => c.code === e.langCode);
            const s = statFor(e.langCode);
            if (!meta) return null;
            return (
              <Card key={e.langCode} className="shadow-sm border-border/70 hover:shadow transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-base font-bold text-white"
                        style={{ background: meta.accent }}
                        aria-hidden
                      >
                        {meta.icon}
                      </span>
                      <div>
                        <p className="font-bold leading-tight">{meta.originalName}</p>
                        <p className="text-xs text-muted-foreground">
                          {meta.faName} · {t.tutor}: {meta.tutor?.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {s && s.dueCount > 0 && <Badge variant="secondary">{t.dueToday}: {s.dueCount}</Badge>}
                      {meta.availableLevels.length > 0 && (
                        <Badge variant="outline" className="text-[10px]">
                          {t.level} {meta.availableLevels.join(", ")}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-muted/60 py-2">
                      <p className="text-sm font-bold">{s?.vocabCount ?? "—"}</p>
                      <p className="text-[10px] text-muted-foreground">{t.wordsLearned}</p>
                    </div>
                    <div className="rounded-lg bg-muted/60 py-2">
                      <p className="text-sm font-bold">{s?.lessonsCompleted ?? "—"}</p>
                      <p className="text-[10px] text-muted-foreground">{t.lessonsDone}</p>
                    </div>
                    <div className="rounded-lg bg-muted/60 py-2">
                      <p className="text-sm font-bold">{s?.minutesThisWeek ?? "—"}</p>
                      <p className="text-[10px] text-muted-foreground">{t.weeklyMinutes}</p>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Button onClick={() => navigate({ name: "language", lang: e.langCode, tab: "learn" })}>
                      <Play className="h-4 w-4 me-2" />
                      {t.continueLearning}
                    </Button>
                    <Button variant="outline" onClick={() => navigate({ name: "language", lang: e.langCode, tab: "learn" })}>
                      {t.tabLearn}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* paused / removed */}
      {(paused.length > 0 || removed.length > 0) && (
        <div className="mt-6">
          <h2 className="mb-2 font-semibold text-sm text-muted-foreground">{t.paused} / {t.removed}</h2>
          <div className="flex flex-wrap gap-2">
            {reActivatable.map((e) => {
              const meta = catalog.find((c) => c.code === e.langCode);
              if (!meta) return null;
              return (
                <Button key={e.langCode} variant="outline" size="sm" onClick={() => reactivate(e.langCode)}>
                  {meta.faName} · {t.activate}
                </Button>
              );
            })}
          </div>
        </div>
      )}

      {/* add language */}
      {availableToAdd.length > 0 && (
        <Button variant="outline" className="mt-6 w-full min-h-12" onClick={() => setAdding(true)}>
          <Plus className="h-4 w-4 me-2" />
          {t.addLanguage}
        </Button>
      )}

      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{t.addLanguage}</DialogTitle>
            <DialogDescription>{t.languagePicker}</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 py-2">
            {availableToAdd.map((c) => (
              <button
                key={c.code}
                onClick={() => enroll(c.code)}
                className="rounded-xl border p-3 text-center hover:bg-accent transition-colors"
              >
                <span
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white"
                  style={{ background: c.accent }}
                  aria-hidden
                >
                  {c.icon}
                </span>
                <p className="mt-1.5 text-xs font-medium">{c.faName}</p>
                <p className="text-[10px] text-muted-foreground" dir="ltr">{c.originalName}</p>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// keep tree-shaking honest — dict getter is used by both labels above
void _gd;
