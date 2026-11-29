"use client";

// Public welcome page (spec 19): brand, short intro, Start Learning, honest feature notes.
import { useApp } from "@/lib/store";
import { getDict } from "@/lib/i18n";
import { Logo } from "@/views/Logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, RefreshCcw, NotebookPen, WifiOff } from "lucide-react";

export default function Welcome() {
  const { uiLang, navigate } = useApp();
  const t = getDict(uiLang);

  const features = [
    { icon: BookOpen, title: t.welcomeFeature1Title, body: t.welcomeFeature1Body },
    { icon: RefreshCcw, title: t.welcomeFeature2Title, body: t.welcomeFeature2Body },
    { icon: NotebookPen, title: t.welcomeFeature3Title, body: t.welcomeFeature3Body },
    { icon: WifiOff, title: t.welcomeFeature4Title, body: t.welcomeFeature4Body },
  ];

  return (
    <div className="flex-1 flex flex-col">
      <header className="px-4 sm:px-6 py-4 flex items-center justify-between max-w-5xl w-full mx-auto">
        <div className="flex items-center gap-2">
          <Logo className="h-9 w-9" />
          <div>
            <p className="font-bold leading-tight">{t.brand}</p>
            <p className="text-[11px] text-muted-foreground leading-tight">{t.brandTagline}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={() => navigate({ name: "auth", mode: "recover" })}>
          {t.haveAccount}
        </Button>
      </header>

      <section className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pb-10">
        <div className="text-center py-10 sm:py-16">
          <Badge variant="outline" className="mb-4 border-sage text-primary">
            {t.eightLangs}
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">{t.welcomeHero}</h1>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto leading-7">{t.welcomeSub}</p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button size="lg" className="min-h-12 px-8 text-base" onClick={() => navigate({ name: "auth", mode: "register" })}>
              {t.startLearning}
            </Button>
            <span className="text-xs text-muted-foreground">{t.installHint}</span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Card key={f.title} className="border-border/70 shadow-sm">
              <CardContent className="p-5">
                <f.icon className="h-6 w-6 text-primary" aria-hidden />
                <h2 className="mt-3 font-semibold text-sm">{f.title}</h2>
                <p className="mt-1.5 text-xs text-muted-foreground leading-6">{f.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          {t.certificateNote}
        </p>
      </section>
    </div>
  );
}
