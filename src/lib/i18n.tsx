"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "en" | "es";

/** A string in both languages: [English, Spanish]. */
export type Bi = readonly [en: string, es: string];

const STORAGE_KEY = "iar-lang";

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  /** Pick the text for the current language. */
  t: (en: string, es: string) => string;
  /** Same as `t`, for a `[en, es]` pair. */
  pick: (pair: Bi) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "es") return saved;
  } catch {
    /* storage blocked */
  }
  return /^es/i.test(navigator.language || "") ? "es" : "en";
}

export function LangProvider({ children }: { children: ReactNode }) {
  // English is rendered on the server; the browser's choice is applied on mount,
  // while the loader still covers the page.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only preference, unknown during SSR
    setLangState(detectLang());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage blocked */
    }
  }, []);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang(lang === "es" ? "en" : "es"),
      t: (en, es) => (lang === "es" ? es : en),
      pick: (pair) => pair[lang === "es" ? 1 : 0],
    }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
