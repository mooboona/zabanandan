// Global client state (zustand). The SPA shell navigates purely with this store:
// the sandbox preview exposes only "/" so all views are internal routes.
"use client";

import { create } from "zustand";
import type { PublicUser, CatalogEntry, Enrollment } from "@/lib/client-api";
import type { UiPrefs } from "@/lib/offline";
import type { UiLang } from "@/lib/i18n";

export type View =
  | { name: "welcome" }
  | { name: "auth"; mode: "register" | "recover" }
  | { name: "code-shown"; recoveryCode: string; username: string }
  | { name: "onboarding" }
  | { name: "dashboard" }
  | { name: "language"; lang: string; tab: LangTab }
  | { name: "lesson"; lang: string; lessonId: string }
  | { name: "review-session"; lang: string }
  | { name: "test"; lang: string; kind: "PLACEMENT" | "LEVEL"; level?: string }
  | { name: "profile" }
  | { name: "admin" }
  | { name: "error-practice"; lang: string };

export type LangTab = "learn" | "review" | "dictionary" | "errors" | "tests" | "culture" | "history";

interface AppState {
  booted: boolean;
  user: PublicUser | null;
  catalog: CatalogEntry[];
  enrollments: Enrollment[];
  view: View;
  history: View[];
  uiLang: UiLang;
  theme: "light" | "dark" | "system";
  textSize: "small" | "medium" | "large";
  online: boolean;
  setBooted: (v: boolean) => void;
  setUser: (u: PublicUser | null) => void;
  setCatalog: (c: CatalogEntry[], e: Enrollment[]) => void;
  navigate: (v: View) => void;
  goBack: () => void;
  applyPrefs: (p: Pick<UiPrefs, "uiLang" | "theme" | "textSize">) => void;
  setOnline: (v: boolean) => void;
}

export const useApp = create<AppState>((set, get) => ({
  booted: false,
  user: null,
  catalog: [],
  enrollments: [],
  view: { name: "welcome" },
  history: [],
  uiLang: "fa",
  theme: "system",
  textSize: "medium",
  online: true,
  setBooted: (v) => set({ booted: v }),
  setUser: (u) => set({ user: u }),
  setCatalog: (catalog, enrollments) => set({ catalog, enrollments }),
  navigate: (v) => set((s) => ({ view: v, history: [...s.history.slice(-20), s.view] })),
  goBack: () => {
    const { history } = get();
    const prev = history[history.length - 1] ?? { name: "dashboard" as const };
    set({ view: prev, history: history.slice(0, -1) });
  },
  applyPrefs: (p) =>
    set({
      uiLang: p.uiLang as UiLang,
      theme: p.theme,
      textSize: p.textSize,
    }),
  setOnline: (v) => set({ online: v }),
}));
