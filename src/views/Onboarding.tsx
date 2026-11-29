"use client";

// Short optional onboarding (spec 19): skippable, replayable, no long questionnaires.
import { useState } from "react";
import { useApp } from "@/lib/store";
import { getDict } from "@/lib/i18n";
import { api } from "@/lib/client-api";
import { Logo } from "@/views/Logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";
import { Languages, Settings, PartyPopper } from "lucide-react";

export default function Onboarding() {
  const { uiLang, catalog, navigate, setUser } = useApp();
  const t = getDict(uiLang);
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const finish = async () => {
    setBusy(true);
    try {
      if (picked) {
        await api.enroll(picked);
      }
      const { catalog: c, enrollments: e } = await api.languages();
      useApp.getState().setCatalog(c, e);
      navigate({ name: "dashboard" });
    } catch {
      toast.error(t.errGeneric);
    } finally {
      setBusy(false);
    }
  };

  const steps = [
    {
      icon: PartyPopper,
      title: t.onboarding1Title,
      body: t.onboarding1Body,
    },
    {
      icon: Languages,
      title: t.onboarding2Title,
      body: t.onboarding2Body,
      custom: (
        <div className="mt-4">
          <p className="text-xs text-muted-foreground mb-2">{t.chooseFirstLang}</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {catalog.map((c) => (
              <button
                key={c.code}
                onClick={() => setPicked(c.code)}
                className={`rounded-xl border p-3 text-center transition-colors ${
                  picked === c.code ? "border-ring bg-accent" : "border-border hover:bg-muted"
                }`}
              >
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold text-white"
                  style={{ background: c.accent }}
                  aria-hidden
                >
                  {c.icon}
                </span>
                <p className="mt-1.5 text-xs font-medium">{c.faName}</p>
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      icon: Settings,
      title: t.onboarding3Title,
      body: t.onboarding3Body,
    },
  ];

  const current = steps[step];

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg shadow-md">
        <CardContent className="p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Logo className="h-10 w-10" />
            <div className="flex gap-1.5" aria-hidden>
              {steps.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-8 rounded-full ${i === step ? "bg-primary" : i < step ? "bg-primary/40" : "bg-border"}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-6 zbd-fade" key={step}>
            <current.icon className="h-8 w-8 text-primary" aria-hidden />
            <h2 className="mt-3 text-xl font-bold">{current.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground leading-7">{current.body}</p>
            {current.custom}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => navigate({ name: "dashboard" })}>
              {t.skip}
            </Button>
            <div className="flex gap-2">
              {step > 0 && (
                <Button variant="outline" onClick={() => setStep((s) => s - 1)}>
                  {t.backToWelcome}
                </Button>
              )}
              {step < steps.length - 1 ? (
                <Button onClick={() => setStep((s) => s + 1)} disabled={step === 1 && !picked}>
                  {t.next}
                </Button>
              ) : (
                <Button onClick={finish} disabled={busy}>
                  {busy ? t.loading : t.finish}
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
