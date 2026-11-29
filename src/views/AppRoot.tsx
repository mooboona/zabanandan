"use client";

// SPA shell — the only user-visible route is "/", so all navigation is internal.
// Boot: cached UI prefs → session check → route. Handles offline indicator,
// PWA install prompt, service-worker registration and background sync flushing.
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { useApp, type View } from "@/lib/store";
import { DEMO } from "@/lib/demo";
import { api, ApiError, onUnauthorized } from "@/lib/client-api";
import { flushQueue, loadUiPrefs, saveUiPrefs, saveProgress, saveCards, type LocalCard } from "@/lib/offline";
import { getDict, uiDir } from "@/lib/i18n";
import Welcome from "@/views/Welcome";
import AuthView from "@/views/AuthView";
import Onboarding from "@/views/Onboarding";
import Dashboard from "@/views/Dashboard";
import LanguageHome from "@/views/LanguageHome";
import LessonPlayer from "@/views/LessonPlayer";
import ReviewSession from "@/views/ReviewSession";
import TestRunner from "@/views/TestRunner";
import ProfileView from "@/views/ProfileView";
import AdminView from "@/views/AdminView";
import ErrorPractice from "@/views/ErrorPractice";
import { Logo } from "@/views/Logo";
import { Button } from "@/components/ui/button";
import { WifiOff, Download, X } from "lucide-react";

type InstallPromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

// remember dismissal for 3 days so the banner does not nag after every reload
const INSTALL_DISMISS_KEY = "zbd_install_dismissed_at";
function installDismissedRecently(): boolean {
  try {
    const at = Number(localStorage.getItem(INSTALL_DISMISS_KEY) ?? "0");
    return at > 0 && Date.now() - at < 3 * 24 * 3600 * 1000;
  } catch {
    return false;
  }
}
function rememberInstallDismissal() {
  try {
    localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now()));
  } catch {
    /* private mode */
  }
}

export default function AppRoot() {
  const {
    booted,
    user,
    view,
    uiLang,
    theme,
    textSize,
    online,
    setBooted,
    setUser,
    setCatalog,
    navigate,
    applyPrefs,
    setOnline,
  } = useApp();
  const { setTheme } = useTheme();
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);
  const t = getDict(uiLang);

  // Scroll back to the top on every internal navigation. Without this, a SPA
  // view swap keeps the previous scroll offset — e.g. a lesson opened after
  // scrolling the dashboard starts mid-page with content hidden behind the
  // sticky header (found while testing pronunciation buttons).
  const viewKey = JSON.stringify(view);
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [viewKey]);

  // ------------------------------ boot ------------------------------
  useEffect(() => {
    let cancelled = false;

    // dead session on any protected call → clear message + back to sign-in
    onUnauthorized(() => {
      const s = useApp.getState();
      s.setUser(null);
      toast.error(getDict(s.uiLang).errSessionExpired);
      s.navigate({ name: "welcome" });
    });

    // instant paint from cached prefs
    const prefs = loadUiPrefs();
    if (prefs) {
      applyPrefs(prefs);
      setTheme(prefs.theme);
    }

    (async () => {
      try {
        const { user: sessionUser } = await api.session();
        if (cancelled) return;
        setUser(sessionUser);
        applyPrefs({
          uiLang: sessionUser.uiLang as "fa" | "en",
          theme: sessionUser.theme as "light" | "dark" | "system",
          textSize: sessionUser.textSize as "small" | "medium" | "large",
        });
        setTheme(sessionUser.theme);
        const { catalog, enrollments } = await api.languages();
        if (cancelled) return;
        setCatalog(catalog, enrollments);
        const active = enrollments.filter((e) => e.status === "ACTIVE");
        navigate(active.length === 0 ? { name: "onboarding" } : { name: "dashboard" });
      } catch (e) {
        if (cancelled) return;
        if (e instanceof ApiError && e.status === 401) {
          navigate({ name: "welcome" });
        } else {
          // offline or server error: try to continue locally if we have a cached identity
          navigate({ name: "welcome" });
        }
      } finally {
        if (!cancelled) setBooted(true);
      }
    })();

    return () => {
      cancelled = true;
    };
     
  }, []);

  // ------------------------- doc-level effects -------------------------
  useEffect(() => {
    document.documentElement.lang = uiLang;
    document.documentElement.dir = uiDir(uiLang);
    document.documentElement.dataset.textSize = textSize;
    saveUiPrefs({ uiLang, theme, textSize });
  }, [uiLang, theme, textSize]);

  // keep next-themes in sync with the user's theme preference
  useEffect(() => {
    setTheme(theme);
  }, [theme, setTheme]);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, [setOnline]);

  // flush queued offline ops when we come back online
  useEffect(() => {
    if (!online || !booted) return;
    (async () => {
      const result = await flushQueue();
      if (result && result.applied > 0) {
        toast.success(t.syncDone);
        // refresh server-truth data
        try {
          const { catalog, enrollments } = await api.languages();
          setCatalog(catalog, enrollments);
        } catch {
          /* stay on cached data */
        }
      }
    })();
  }, [online, booted, t.syncDone, setCatalog]);

  // service worker + install prompt (demo build: no SW — static host paths differ)
  useEffect(() => {
    if (DEMO) return;
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const onInstall = (e: Event) => {
      e.preventDefault();
      if (!installDismissedRecently()) setInstallEvent(e as InstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onInstall);
    return () => window.removeEventListener("beforeinstallprompt", onInstall);
  }, []);

  if (!booted) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center gap-3 bg-background">
        <Logo className="h-14 w-14" />
        <p className="text-sm text-muted-foreground">{t.loading}</p>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      {!online && (
        <div className="sticky top-0 z-40 bg-amber-100 text-amber-950 dark:bg-amber-900/60 dark:text-amber-100 text-center text-xs py-1.5 px-4 flex items-center justify-center gap-2">
          <WifiOff className="h-3.5 w-3.5" />
          <span>{t.offlineIndicator}</span>
        </div>
      )}

      <main className="flex-1 flex flex-col">
        {DEMO && (
          <div className="mx-4 mt-3 rounded-lg border border-amber-600/30 bg-amber-500/10 px-3 py-2 text-[11px] leading-5 text-amber-800 dark:text-amber-200" role="note">
            {t.demoNotice}
          </div>
        )}
        <ViewRouter view={view} />
      </main>

      {installEvent && (
        <div className="mx-4 mb-4 sm:ms-auto sm:me-4 max-w-sm rounded-xl border bg-card p-4 shadow-lg zbd-fade" role="dialog" aria-label={t.installerTitle}>
          <div className="flex items-start gap-3">
            <Download className="h-5 w-5 text-primary mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold">{t.installerTitle}</p>
              <p className="text-xs text-muted-foreground mt-1">{t.installerBody}</p>
              <div className="mt-3 flex gap-2">
                <Button
                  size="sm"
                  onClick={async () => {
                    await installEvent.prompt();
                    setInstallEvent(null);
                  }}
                >
                  {t.install}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    rememberInstallDismissal();
                    setInstallEvent(null);
                  }}
                >
                  {t.later}
                </Button>
              </div>
            </div>
            <button
              aria-label={t.close}
              onClick={() => {
                rememberInstallDismissal();
                setInstallEvent(null);
              }}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <footer className="mt-auto pb-[env(safe-area-inset-bottom)]">
        <div className="border-t border-border/60 py-3 px-4 text-center text-[11px] text-muted-foreground">
          زبان‌دان — Zabandan · {t.brandTagline}
        </div>
      </footer>
    </div>
  );
}

function ViewRouter({ view }: { view: View }) {
  switch (view.name) {
    case "welcome":
      return <Welcome />;
    case "auth":
      return <AuthView mode={view.mode} />;
    case "code-shown":
      return <AuthView mode="register" showCode={{ recoveryCode: view.recoveryCode, username: view.username }} />;
    case "onboarding":
      return <Onboarding />;
    case "dashboard":
      return <Dashboard />;
    case "language":
      return <LanguageHome lang={view.lang} tab={view.tab} />;
    case "lesson":
      return <LessonPlayer lang={view.lang} lessonId={view.lessonId} />;
    case "review-session":
      return <ReviewSession lang={view.lang} />;
    case "test":
      return <TestRunner lang={view.lang} kind={view.kind} level={view.level} />;
    case "error-practice":
      return <ErrorPractice lang={view.lang} />;
    case "profile":
      return <ProfileView />;
    case "admin":
      return <AdminView />;
    default:
      return <Dashboard />;
  }
}

// re-export helpers used by views for saving offline snapshots
export { saveProgress, saveCards, type LocalCard };
