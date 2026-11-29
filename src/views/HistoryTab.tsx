"use client";

// Learning history & analytics (spec 17): real recorded activity only,
// weekly/monthly reports, skill charts, lesson and test history. No PDF export.
import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { getDict } from "@/lib/i18n";
import { api, LangReport } from "@/lib/client-api";
import type { LanguageContent } from "@/lib/content/types";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { TrendingUp, CheckCircle2, ClipboardList, Target } from "lucide-react";

export default function HistoryTab({ lang, content }: { lang: string; content: LanguageContent }) {
  const { uiLang } = useApp();
  const t = getDict(uiLang);
  const [data, setData] = useState<Awaited<ReturnType<typeof api.statsLang>> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const d = await api.statsLang(lang);
        setData(d);
      } catch {
        setData(null);
      } finally {
        setLoading(false);
      }
    })();
  }, [lang]);

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-40 rounded-xl" />
        <Skeleton className="h-24 rounded-xl" />
      </div>
    );
  }

  if (!data) {
    return <p className="text-sm text-muted-foreground text-center py-10">{t.noDataYet}</p>;
  }

  const hasAny =
    data.weekly.minutes > 0 ||
    data.monthly.minutes > 0 ||
    data.lessonHistory.length > 0 ||
    data.testHistory.length > 0;

  if (!hasAny) {
    return <p className="text-sm text-muted-foreground text-center py-10">{t.noDataYet}</p>;
  }

  const chartData = data.daily.slice(-14).map((d) => ({
    date: d.date.slice(5).replace("-", "/"),
    minutes: d.minutes,
  }));

  const Report = ({ r, title }: { r: LangReport; title: string }) => (
    <Card className="shadow-sm border-border/70">
      <CardContent className="p-5 space-y-3">
        <h3 className="font-semibold text-sm flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          {title}
        </h3>
        <div className="grid grid-cols-4 gap-2 text-center">
          <div className="rounded-lg bg-muted/60 py-2">
            <p className="text-sm font-bold">{r.minutes}</p>
            <p className="text-[10px] text-muted-foreground">{t.minutes}</p>
          </div>
          <div className="rounded-lg bg-muted/60 py-2">
            <p className="text-sm font-bold">{r.lessonsCompleted}</p>
            <p className="text-[10px] text-muted-foreground">{t.lessons}</p>
          </div>
          <div className="rounded-lg bg-muted/60 py-2">
            <p className="text-sm font-bold">{r.reviews}</p>
            <p className="text-[10px] text-muted-foreground">{t.reviews}</p>
          </div>
          <div className="rounded-lg bg-muted/60 py-2">
            <p className="text-sm font-bold">{r.tests}</p>
            <p className="text-[10px] text-muted-foreground">{t.tests}</p>
          </div>
        </div>

        {r.skills.length > 0 && (
          <div className="space-y-2">
            {r.skills.map((s) => (
              <div key={s.skill} className="flex items-center gap-2 text-xs">
                <span className="w-16 shrink-0 text-muted-foreground">{s.labelFa}</span>
                <Progress value={s.accuracy} className="h-1.5 flex-1" />
                <span className="w-10 text-end font-medium" dir="ltr">{s.accuracy}%</span>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-3 text-xs pt-1">
          {r.strengths.length > 0 && (
            <p className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              {t.strengths}: {r.strengths.map((s) => s.labelFa).join("، ")}
            </p>
          )}
          {r.weaknesses.length > 0 && (
            <p className="flex items-center gap-1.5">
              <Target className="h-3.5 w-3.5 text-amber-600" />
              {t.weaknesses}: {r.weaknesses.map((s) => s.labelFa).join("، ")}
            </p>
          )}
        </div>
        {r.suggestedFocus && (
          <p className="text-xs text-muted-foreground">
            {t.suggestedFocus}: <span className="font-medium text-foreground">{r.suggestedFocus}</span>
          </p>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-4">
      <Card className="shadow-sm border-border/70">
        <CardContent className="p-5">
          <h3 className="font-semibold text-sm mb-3">
            {t.tabHistory} — {content.meta.faName}
          </h3>
          <div className="h-44" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
                <XAxis dataKey="date" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} interval={2} />
                <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 }}
                  formatter={(v) => [`${v} ${t.minutes}`, ""]}
                />
                <Bar dataKey="minutes" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">{t.streakNone}</p>
        </CardContent>
      </Card>

      <Report r={data.weekly} title={t.weeklyReport} />
      <Report r={data.monthly} title={t.monthlyReport} />

      <Accordion type="multiple" className="space-y-2">
        <AccordionItem value="lessons" className="border-border/70 rounded-xl border bg-card px-4">
          <AccordionTrigger className="text-sm font-semibold no-underline">
            <span className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-primary" />
              {t.lessonHistory}
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-2">
            {data.lessonHistory.length === 0 ? (
              <p className="text-xs text-muted-foreground">{t.noDataYet}</p>
            ) : (
              data.lessonHistory.map((l) => (
                <div key={l.lessonId} className="flex items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2">
                  <div className="min-w-0">
                    <p className="text-xs font-medium truncate">{l.titleFa}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(l.updatedAt).toLocaleDateString(uiLang === "fa" ? "fa-IR" : "en-US")}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {l.lastScore !== null && (
                      <Badge variant="outline" className="text-[10px]" dir="ltr">
                        {l.lastScore}%
                      </Badge>
                    )}
                    {l.status === "COMPLETED" && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                  </div>
                </div>
              ))
            )}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="tests" className="border-border/70 rounded-xl border bg-card px-4">
          <AccordionTrigger className="text-sm font-semibold no-underline">
            <span className="flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-primary" />
              {t.testHistory}
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-2">
            {data.testHistory.length === 0 ? (
              <p className="text-xs text-muted-foreground">{t.noDataYet}</p>
            ) : (
              data.testHistory.map((ts) => (
                <div key={ts.id} className="flex items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2">
                  <div>
                    <p className="text-xs font-medium">
                      {ts.kind === "PLACEMENT" ? t.placementTest : `${t.levelExam} ${ts.level ?? ""}`}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(ts.createdAt).toLocaleDateString(uiLang === "fa" ? "fa-IR" : "en-US")}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Badge variant="outline" className="text-[10px]" dir="ltr">
                      {ts.scorePercent}%
                    </Badge>
                    {ts.passed && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                  </div>
                </div>
              ))
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {data.totals.lessonsCompleted > 0 && (
        <p className="text-center text-xs text-muted-foreground">
          {t.lessonsDone}: {data.totals.lessonsCompleted}
        </p>
      )}
    </div>
  );
}
