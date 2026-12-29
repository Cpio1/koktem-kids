"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "@/data/translations";
import { A11Y_KEY, LANG_KEY } from "./preferences.boot";

/* Язык и настройки доступности. Меняются только вручную и хранятся в localStorage. */

export type A11y = {
  text: 100 | 125 | 150 | 200;
  scheme: "normal" | "bw" | "wb" | "blue";
  line: 0 | 1 | 2;
  letter: 0 | 1 | 2;
  images: "normal" | "gray" | "hidden";
  motion: boolean;
};
export type Preferences = { lang: Lang; a11y: A11y };

export const defaultA11y: A11y = { text: 100, scheme: "normal", line: 0, letter: 0, images: "normal", motion: true };
const initial: Preferences = { lang: "kk", a11y: defaultA11y };

let state: Preferences = initial;
let loaded = false;
const listeners = new Set<() => void>();

const pick = <T,>(value: unknown, allowed: readonly T[], fallback: T): T => (allowed.includes(value as T) ? (value as T) : fallback);

function load(): Preferences {
  if (loaded) return state;
  loaded = true;
  try {
    const raw = JSON.parse(localStorage.getItem(A11Y_KEY) ?? "null") ?? {};
    state = {
      lang: localStorage.getItem(LANG_KEY) === "ru" ? "ru" : "kk",
      a11y: {
        text: pick(raw.text, [100, 125, 150, 200], 100),
        scheme: pick(raw.scheme, ["normal", "bw", "wb", "blue"], "normal"),
        line: pick(raw.line, [0, 1, 2], 0),
        letter: pick(raw.letter, [0, 1, 2], 0),
        images: pick(raw.images, ["normal", "gray", "hidden"], "normal"),
        motion: raw.motion !== false,
      },
    };
  } catch {
    /* хранилище недоступно — остаются значения по умолчанию */
  }
  return state;
}

function applyA11y(a: A11y) {
  const h = document.documentElement;
  const set = (key: string, value: string | null) => (value === null ? delete h.dataset[key] : (h.dataset[key] = value));
  if (a.text === 100) h.style.removeProperty("--ts");
  else h.style.setProperty("--ts", String(a.text / 100));
  set("text", a.text === 100 ? null : String(a.text));
  set("scheme", a.scheme === "normal" ? null : a.scheme);
  set("line", a.line ? String(a.line) : null);
  set("letter", a.letter ? String(a.letter) : null);
  set("images", a.images === "normal" ? null : a.images);
  set("motion", a.motion ? null : "off");
}

function commit(next: Preferences) {
  state = next;
  applyA11y(next.a11y);
  try {
    localStorage.setItem(LANG_KEY, next.lang);
    if (JSON.stringify(next.a11y) === JSON.stringify(defaultA11y)) localStorage.removeItem(A11Y_KEY);
    else localStorage.setItem(A11Y_KEY, JSON.stringify(next.a11y));
  } catch {
    /* приватный режим: настройки действуют до закрытия вкладки */
  }
  listeners.forEach((l) => l());
}

export const setLang = (lang: Lang) => commit({ ...load(), lang });
export const setA11y = (patch: Partial<A11y>) => commit({ ...load(), a11y: { ...load().a11y, ...patch } });
export const resetA11y = () => setA11y(defaultA11y);

export function usePreferences(): Preferences {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    load,
    () => initial,
  );
}
