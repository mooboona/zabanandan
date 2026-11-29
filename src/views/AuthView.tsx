"use client";

// Authentication (spec 22): passwordless registration + recovery-code sign-in.
// The recovery code is shown exactly once, with a download/save flow.
import { useState } from "react";
import { useApp } from "@/lib/store";
import { getDict } from "@/lib/i18n";
import { api, ApiError } from "@/lib/client-api";
import { Logo } from "@/views/Logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";
import { ArrowLeft, Copy, Download, ShieldCheck, TriangleAlert } from "lucide-react";

export default function AuthView({
  mode,
  showCode,
}: {
  mode: "register" | "recover";
  showCode?: { recoveryCode: string; username: string };
}) {
  const { uiLang, navigate, setUser, setCatalog } = useApp();
  const t = getDict(uiLang);
  const [username, setUsername] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const afterLogin = async () => {
    const [{ catalog, enrollments }] = await Promise.all([api.languages()]);
    setCatalog(catalog, enrollments);
    navigate(enrollments.filter((e) => e.status === "ACTIVE").length === 0 ? { name: "onboarding" } : { name: "dashboard" });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      if (showCode) {
        await afterLogin();
        return;
      }
      if (mode === "register") {
        const { user, recoveryCode } = await api.register(username);
        setUser(user);
        navigate({ name: "code-shown", recoveryCode, username: user.username });
      } else {
        const { user } = await api.recover(username, code);
        setUser(user);
        toast.success(`${t.welcomeBack}, ${user.displayName ?? user.username}`);
        await afterLogin();
      }
    } catch (err) {
      if (err instanceof ApiError) setError(err.message);
      else setError(t.errGeneric);
    } finally {
      setBusy(false);
    }
  };

  if (showCode) {
    const download = () => {
      const blob = new Blob(
        [
          `Zabandan / زبان‌دان\n${t.username}: ${showCode.username}\n${t.recoveryCode}: ${showCode.recoveryCode}\n\n${t.saveCodeWarning}\n`,
        ],
        { type: "text/plain;charset=utf-8" },
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "zabandan-recovery-code.txt";
      a.click();
      URL.revokeObjectURL(url);
    };

    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-2">
              <Logo className="h-12 w-12" />
            </div>
            <CardTitle className="flex items-center justify-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              {t.recoveryCode}
            </CardTitle>
            <CardDescription>{t.saveCodeWarning}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border-2 border-dashed border-ring/60 bg-accent/40 p-5 text-center select-all" dir="ltr">
              <span className="text-2xl font-bold tracking-[0.2em] font-mono">{showCode.recoveryCode}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={download}>
                <Download className="h-4 w-4 me-2" />
                {t.downloadCode}
              </Button>
              <Button
                variant="outline"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(showCode.recoveryCode);
                    toast.success(t.copied);
                  } catch {
                    toast.error(t.errGeneric);
                  }
                }}
              >
                <Copy className="h-4 w-4 me-2" />
                {t.copy}
              </Button>
            </div>
            <Button className="w-full min-h-12" onClick={submit} disabled={busy}>
              {t.iSavedIt}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-md">
        <CardHeader>
          <CardTitle>{mode === "register" ? t.createAccount : t.recoverTitle}</CardTitle>
          <CardDescription>{mode === "register" ? t.createAccountSub : t.recoverSub}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">{t.username}</Label>
              <Input
                id="username"
                dir="ltr"
                autoComplete="username"
                placeholder={t.usernamePlaceholder}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                minLength={3}
              />
            </div>
            {mode === "recover" && (
              <div className="space-y-2">
                <Label htmlFor="code">{t.recoveryCode}</Label>
                <Input
                  id="code"
                  dir="ltr"
                  autoComplete="off"
                  placeholder="XXXX-XXXX-XXXX"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  required
                />
              </div>
            )}
            {error && (
              <Alert variant="destructive">
                <TriangleAlert className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <Button type="submit" className="w-full min-h-12" disabled={busy}>
              {busy ? t.loading : mode === "register" ? t.chooseUsername : t.loginBtn}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => navigate({ name: "welcome" })}
            >
              <ArrowLeft className="h-4 w-4 me-2 rtl:rotate-180" />
              {t.backToWelcome}
            </Button>
            {mode === "register" && (
              <p className="text-[11px] text-muted-foreground text-center leading-5">
                {t.saveCodeWarning}
              </p>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
