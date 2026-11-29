"use client";

// Profile (spec 16, 22, 23): identity, preferences, language management,
// recovery-code rotation, reminders, certificates, deactivation & deletion.
import { useEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { getDict, UI_LANGS } from "@/lib/i18n";
import { api, ApiError } from "@/lib/client-api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "sonner";
import { ArrowRight, ArrowLeft, Award, Bell, KeyRound, LogOut, ShieldCheck, TriangleAlert, UserRound } from "lucide-react";

const AVATARS = ["book", "compass", "star", "leaf", "bird", "moon", "sun", "wave"] as const;

export default function ProfileView() {
  const { uiLang, user, setUser, navigate, applyPrefs, setCatalog } = useApp();
  const t = getDict(uiLang);
  const [displayName, setDisplayName] = useState("");
  const [avatarKey, setAvatarKey] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [certs, setCerts] = useState<{ id: string; langCode: string; level: string; serial: string; issuedAt: string }[] | null>(null);
  const [enrollments, setEnrollments] = useState<{ langCode: string; status: string }[]>([]);
  const [catalog, setCatalogLocal] = useState<{ code: string; faName: string; accent: string; icon: string }[]>([]);
  const [remindOn, setRemindOn] = useState(false);
  const [remindTime, setRemindTime] = useState("20:00");
  const [currentCode, setCurrentCode] = useState("");
  const [newCode, setNewCode] = useState<string | null>(null);
  const [confirmText, setConfirmText] = useState("");

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName ?? "");
      setAvatarKey(user.avatarKey);
    }
    (async () => {
      try {
        const [langs, certsRes] = await Promise.all([api.languages(), api.certificates()]);
        setCatalogLocal(langs.catalog);
        setEnrollments(langs.enrollments);
        setCerts(certsRes.certificates);
      } catch {
        /* offline */
      }
    })();
    try {
      const saved = localStorage.getItem("zbd_reminder");
      if (saved) {
        const r = JSON.parse(saved) as { on: boolean; time: string };
        setRemindOn(r.on);
        setRemindTime(r.time);
      }
    } catch {
      /* no reminders saved */
    }
  }, [user]);

  const saveProfile = async () => {
    setBusy(true);
    try {
      const { user: updated } = await api.updateProfile({ displayName, avatarKey: avatarKey ?? undefined });
      setUser(updated);
      toast.success(t.saved);
    } catch {
      toast.error(t.errGeneric);
    } finally {
      setBusy(false);
    }
  };

  const setPref = async (patch: { uiLang?: "fa" | "en"; theme?: "light" | "dark" | "system"; textSize?: "small" | "medium" | "large" }) => {
    try {
      const { user: updated } = await api.updateProfile(patch);
      setUser(updated);
      applyPrefs({
        uiLang: updated.uiLang as "fa" | "en",
        theme: updated.theme as "light" | "dark" | "system",
        textSize: updated.textSize as "small" | "medium" | "large",
      });
    } catch {
      // offline: apply locally, sync later via profile PATCH retry
      applyPrefs(patch as never);
    }
  };

  const rotate = async () => {
    setBusy(true);
    try {
      const { newCode: code } = await api.rotateRecovery(currentCode);
      setNewCode(code);
      setCurrentCode("");
      toast.success(t.saved);
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : t.errGeneric);
    } finally {
      setBusy(false);
    }
  };

  const saveReminder = async (on: boolean, time: string) => {
    setRemindOn(on);
    setRemindTime(time);
    localStorage.setItem("zbd_reminder", JSON.stringify({ on, time }));
    if (on && typeof Notification !== "undefined") {
      const perm = await Notification.requestPermission();
      if (perm !== "granted") {
        toast.error(t.remindersDesc);
      } else if (on) {
        toast.success(t.saved);
      }
    }
  };

  const manage = async (code: string, action: "pause" | "resume" | "remove") => {
    try {
      await api.manageLanguage(code, action);
      const langs = await api.languages();
      setEnrollments(langs.enrollments);
      setCatalog(langs.catalog, langs.enrollments);
      toast.success(t.saved);
    } catch {
      toast.error(t.errGeneric);
    }
  };

  const deleteLanguage = async (code: string) => {
    try {
      await api.deleteLanguage(code, confirmText);
      const langs = await api.languages();
      setEnrollments(langs.enrollments);
      setCatalog(langs.catalog, langs.enrollments);
      setConfirmText("");
      toast.success(t.saved);
    } catch (e) {
      toast.error(e instanceof ApiError ? e.message : t.errGeneric);
    }
  };

  const deactivate = async () => {
    try {
      await api.deactivate();
      setUser(null);
      navigate({ name: "welcome" });
    } catch {
      toast.error(t.errGeneric);
    }
  };

  const deleteAccount = async () => {
    try {
      await api.deleteAccount();
      setUser(null);
      navigate({ name: "welcome" });
    } catch {
      toast.error(t.errGeneric);
    }
  };

  const logout = async () => {
    await api.logout().catch(() => {});
    setUser(null);
    navigate({ name: "welcome" });
  };

  if (!user) {
    return (
      <div className="flex-1 w-full max-w-xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-40 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="flex-1 w-full max-w-2xl mx-auto px-3 sm:px-4 py-5 space-y-4">
      <header className="flex items-center gap-2">
        <Button variant="ghost" size="icon" aria-label={t.navHome} onClick={() => navigate({ name: "dashboard" })}>
          {uiLang === "fa" ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
        </Button>
        <h1 className="font-bold">{t.profileTitle}</h1>
      </header>

      {/* identity */}
      <Card className="shadow-sm border-border/70">
        <CardContent className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent">
              <UserRound className="h-6 w-6 text-accent-foreground" aria-hidden />
            </span>
            <div>
              <p className="font-bold">{user.displayName ?? user.username}</p>
              <p className="text-xs text-muted-foreground" dir="ltr">
                @{user.username}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {t.memberSince}: {new Date(user.createdAt).toLocaleDateString(uiLang === "fa" ? "fa-IR" : "en-US")}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="displayName">{t.displayName}</Label>
            <div className="flex gap-2">
              <Input id="displayName" value={displayName} onChange={(e) => setDisplayName(e.target.value)} maxLength={40} />
              <Button onClick={saveProfile} disabled={busy}>
                {t.save}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label>{t.profileTitle} — آواتار</Label>
            <div className="flex flex-wrap gap-1.5">
              {AVATARS.map((a) => (
                <button
                  key={a}
                  onClick={() => setAvatarKey(a)}
                  aria-label={a}
                  className={`h-9 w-9 rounded-full border text-xs ${avatarKey === a ? "border-ring bg-accent" : "border-border hover:bg-muted"}`}
                >
                  {a === "book" ? "📚" : a === "compass" ? "🧭" : a === "star" ? "★" : a === "leaf" ? "☘" : a === "bird" ? "🕊" : a === "moon" ? "☾" : a === "sun" ? "☀" : "≈"}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* settings */}
      <Card className="shadow-sm border-border/70">
        <CardContent className="p-5 space-y-4">
          <h2 className="font-semibold text-sm">{t.settings}</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label>{t.uiLanguage}</Label>
              <Select value={uiLang} onValueChange={(v) => setPref({ uiLang: v as "fa" | "en" })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {UI_LANGS.map((l) => (
                    <SelectItem key={l.code} value={l.code}>
                      {l.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>{t.theme}</Label>
              <Select value={user.theme} onValueChange={(v) => setPref({ theme: v as "light" | "dark" | "system" })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">{t.themeLight}</SelectItem>
                  <SelectItem value="dark">{t.themeDark}</SelectItem>
                  <SelectItem value="system">{t.themeSystem}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>{t.textSize}</Label>
              <Select value={user.textSize} onValueChange={(v) => setPref({ textSize: v as "small" | "medium" | "large" })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">{t.textSmall}</SelectItem>
                  <SelectItem value="medium">{t.textMedium}</SelectItem>
                  <SelectItem value="large">{t.textLarge}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* certificates */}
      <Card className="shadow-sm border-border/70">
        <CardContent className="p-5 space-y-3">
          <h2 className="font-semibold text-sm flex items-center gap-2">
            <Award className="h-4 w-4 text-primary" />
            {t.certificates}
          </h2>
          {!certs ? (
            <Skeleton className="h-10 rounded-lg" />
          ) : certs.length === 0 ? (
            <p className="text-xs text-muted-foreground">{t.noCertificates}</p>
          ) : (
            <div className="space-y-2">
              {certs.map((c) => (
                <div key={c.id} className="flex items-center justify-between rounded-lg bg-muted/40 px-3 py-2">
                  <div>
                    <p className="text-xs font-medium">
                      {catalog.find((x) => x.code === c.langCode)?.faName ?? c.langCode} — {t.level} {c.level}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(c.issuedAt).toLocaleDateString(uiLang === "fa" ? "fa-IR" : "en-US")}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-[10px]" dir="ltr">
                    {c.serial}
                  </Badge>
                </div>
              ))}
              <p className="text-[11px] text-muted-foreground">{t.certificateNote}</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Accordion type="multiple" className="space-y-2">
        {/* language management */}
        <AccordionItem value="langs" className="border-border/70 rounded-xl border bg-card px-4">
          <AccordionTrigger className="text-sm font-semibold no-underline">{t.languageManagement}</AccordionTrigger>
          <AccordionContent className="space-y-3">
            {enrollments.map((e) => {
              const meta = catalog.find((x) => x.code === e.langCode);
              if (!meta) return null;
              return (
                <div key={e.langCode} className="rounded-lg border p-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[11px] font-bold text-white"
                        style={{ background: meta.accent }}
                        aria-hidden
                      >
                        {meta.icon}
                      </span>
                      <p className="text-sm font-medium">{meta.faName}</p>
                      <Badge variant="outline" className="text-[10px]">
                        {e.status === "ACTIVE" ? "" : e.status === "PAUSED" ? t.paused : t.removed}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {e.status === "ACTIVE" && (
                      <>
                        <Button size="sm" variant="outline" onClick={() => manage(e.langCode, "pause")}>
                          {t.pauseLang}
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => manage(e.langCode, "remove")}>
                          {t.removed}
                        </Button>
                      </>
                    )}
                    {e.status !== "ACTIVE" && (
                      <Button size="sm" variant="outline" onClick={() => manage(e.langCode, "resume")}>
                        {t.reactivate}
                      </Button>
                    )}
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size="sm" variant="ghost" className="text-destructive">
                          <TriangleAlert className="h-3.5 w-3.5 me-1" />
                          {t.resetLang}
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>{t.confirmDeleteLang} ({meta.faName})</AlertDialogTitle>
                          <AlertDialogDescription>{t.deleteLangDesc}</AlertDialogDescription>
                        </AlertDialogHeader>
                        <Input value={confirmText} onChange={(ev) => setConfirmText(ev.target.value)} placeholder={meta.faName} />
                        <AlertDialogFooter>
                          <AlertDialogCancel onClick={() => setConfirmText("")}>{t.cancel}</AlertDialogCancel>
                          <AlertDialogAction
                            className="bg-destructive text-destructive-foreground"
                            disabled={confirmText !== meta.faName}
                            onClick={() => deleteLanguage(e.langCode)}
                          >
                            {t.confirmDeleteLang}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              );
            })}
          </AccordionContent>
        </AccordionItem>

        {/* reminders */}
        <AccordionItem value="reminders" className="border-border/70 rounded-xl border bg-card px-4">
          <AccordionTrigger className="text-sm font-semibold no-underline">
            <span className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-primary" />
              {t.reminders}
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-3">
            <p className="text-xs text-muted-foreground">{t.remindersDesc}</p>
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="remind">{t.remindersEnable}</Label>
              <Switch
                id="remind"
                checked={remindOn}
                onCheckedChange={(v) => saveReminder(v, remindTime)}
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="remindTime">{t.remindersTime}</Label>
              <Input
                id="remindTime"
                type="time"
                dir="ltr"
                className="w-28"
                value={remindTime}
                onChange={(e) => saveReminder(remindOn, e.target.value)}
              />
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* recovery rotation */}
        <AccordionItem value="recovery" className="border-border/70 rounded-xl border bg-card px-4">
          <AccordionTrigger className="text-sm font-semibold no-underline">
            <span className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-primary" />
              {t.rotation}
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-3">
            <p className="text-xs text-muted-foreground">{t.rotateCodeDesc}</p>
            <div className="flex gap-2">
              <Input
                dir="ltr"
                placeholder={`${t.currentRecoveryCode}: XXXX-XXXX-XXXX`}
                value={currentCode}
                onChange={(e) => setCurrentCode(e.target.value.toUpperCase())}
              />
              <Button onClick={rotate} disabled={busy || currentCode.length < 10}>
                {t.rotateCode}
              </Button>
            </div>
            {newCode && (
              <div className="rounded-xl border-2 border-dashed border-ring/60 bg-accent/40 p-4 text-center select-all" dir="ltr">
                <p className="text-lg font-bold tracking-[0.2em] font-mono">{newCode}</p>
                <p className="text-[11px] text-muted-foreground mt-1">{t.newCodeShown}</p>
              </div>
            )}
          </AccordionContent>
        </AccordionItem>

        {/* account actions */}
        <AccordionItem value="account" className="border-border/70 rounded-xl border bg-card px-4">
          <AccordionTrigger className="text-sm font-semibold no-underline">
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              {t.dangerZone}
            </span>
          </AccordionTrigger>
          <AccordionContent className="space-y-4">
            <div className="rounded-lg border p-3 space-y-2">
              <p className="text-sm font-medium">{t.deactivateAccount}</p>
              <p className="text-xs text-muted-foreground">{t.deactivateDesc}</p>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="sm" variant="outline">
                    {t.deactivateAccount}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>{t.deactivateAccount}</AlertDialogTitle>
                    <AlertDialogDescription>{t.deactivateDesc}</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
                    <AlertDialogAction onClick={deactivate}>{t.yes}</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
            <div className="rounded-lg border border-destructive/40 p-3 space-y-2">
              <p className="text-sm font-medium text-destructive">{t.deleteAccount}</p>
              <p className="text-xs text-muted-foreground">{t.deleteAccountDesc}</p>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="sm" variant="destructive">
                    {t.deleteAccount}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>{t.confirmDeleteAccount}</AlertDialogTitle>
                    <AlertDialogDescription>{t.deleteAccountDesc}</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
                    <AlertDialogAction className="bg-destructive text-destructive-foreground" onClick={deleteAccount}>
                      {t.yes}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Button variant="ghost" className="w-full min-h-12" onClick={logout}>
        <LogOut className="h-4 w-4 me-2" />
        {t.logout}
      </Button>
    </div>
  );
}
