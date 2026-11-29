// Offline layer (spec 25): content caching, local progress mirror, op queue, sync.
// Honest scope: downloaded content + queued ops survive reloads; server merge is
// additive (never deletes valid progress). No destructive conflicts exist by design.
"use client";

import type { LanguageContent } from "@/lib/content/types";
import { DEMO } from "@/lib/demo";

const CONTENT_PREFIX = "zbd_content_";
const PROGRESS_PREFIX = "zbd_progress_";
const CARDS_PREFIX = "zbd_cards_";
const QUEUE_KEY = "zbd_ops_queue";
const UI_KEY = "zbd_ui_prefs";

export type QueuedOp = { id: string; type: string; ts: number; data: Record<string, unknown> };

function lsGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function lsSet(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage full — content cache degrades gracefully */
  }
}

// ------------------------------- content -----------------------------------

export async function loadContent(code: string): Promise<LanguageContent | null> {
  // fix 17: cache-first served STALE course content after content updates (B2
  // modules invisible because cached module levels pointed at an old level id).
  // Now network-first like SW v2 for navigations: fresh content whenever online,
  // cached copy only as the offline fallback (corrupted cache → refetch).
  const cached = lsGet(CONTENT_PREFIX + code);
  try {
    // via the api client (Bearer token + demo backend) — a raw fetch broke in
    // cookie-blocked and static-demo environments (fix 13, mirrors fix 10)
    const { api } = await import("@/lib/client-api");
    const body = await api.content<LanguageContent>(code);
    lsSet(CONTENT_PREFIX + code, JSON.stringify(body.content));
    return body.content;
  } catch {
    if (cached) {
      try {
        return JSON.parse(cached) as LanguageContent;
      } catch {
        /* corrupted cache → give up */
      }
    }
    return null;
  }
}

export function hasCachedContent(code: string): boolean {
  return !!lsGet(CONTENT_PREFIX + code);
}

// ------------------------------- progress ----------------------------------

export type ProgressSnapshot = Record<string, unknown>;

export function saveProgress(code: string, data: unknown) {
  lsSet(PROGRESS_PREFIX + code, JSON.stringify({ data, savedAt: Date.now() }));
}

export function loadProgress<T>(code: string): T | null {
  const raw = lsGet(PROGRESS_PREFIX + code);
  if (!raw) return null;
  try {
    return (JSON.parse(raw).data as T) ?? null;
  } catch {
    return null;
  }
}

export type LocalCard = {
  vocabId: string;
  favorite: boolean;
  inReview: boolean;
  reps: number;
  lapses: number;
  easiness: number;
  intervalDays: number;
  dueAt: string;
};

export function saveCards(code: string, cards: LocalCard[]) {
  lsSet(CARDS_PREFIX + code, JSON.stringify({ cards, savedAt: Date.now() }));
}

export function loadCards(code: string): LocalCard[] | null {
  const raw = lsGet(CARDS_PREFIX + code);
  if (!raw) return null;
  try {
    return JSON.parse(raw).cards as LocalCard[];
  } catch {
    return null;
  }
}

// ------------------------------- op queue ----------------------------------

export function queueOp(type: string, data: Record<string, unknown>): QueuedOp {
  const op: QueuedOp = { id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, type, ts: Date.now(), data };
  const ops = getQueue();
  ops.push(op);
  // keep the queue bounded
  lsSet(QUEUE_KEY, JSON.stringify(ops.slice(-500)));
  return op;
}

export function getQueue(): QueuedOp[] {
  const raw = lsGet(QUEUE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as QueuedOp[];
  } catch {
    return [];
  }
}

export function setQueue(ops: QueuedOp[]) {
  lsSet(QUEUE_KEY, JSON.stringify(ops.slice(-500)));
}

export async function flushQueue(): Promise<{ applied: number; failed: number } | null> {
  if (DEMO) return { applied: 0, failed: 0 }; // demo writes locally — nothing to sync
  const ops = getQueue();
  if (ops.length === 0) return { applied: 0, failed: 0 };
  if (typeof navigator !== "undefined" && !navigator.onLine) return null;
  try {
    // carry the session token explicitly — the preview iframe blocks cookies,
    // so header-based auth is required for the sync API
    const { getSessionToken } = await import("@/lib/client-api");
    const token = getSessionToken();
    const res = await fetch("/api/sync", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ ops }),
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { applied: number; failed: number };
    setQueue([]);
    return body;
  } catch {
    return null;
  }
}

// ------------------------------- UI prefs ----------------------------------

export type UiPrefs = { uiLang: "fa" | "en"; theme: "light" | "dark" | "system"; textSize: "small" | "medium" | "large" };

export function saveUiPrefs(p: UiPrefs) {
  lsSet(UI_KEY, JSON.stringify(p));
}

export function loadUiPrefs(): UiPrefs | null {
  const raw = lsGet(UI_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UiPrefs;
  } catch {
    return null;
  }
}
