"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

export type Cut = "m" | "w";

interface SiteContextValue {
  /** Short status message shown at the top of the screen. */
  toast: (message: string) => void;
  toastMessage: string;
  toastOn: boolean;
  /** Men's or women's cut, shared between the home cards and the product page. */
  cut: Cut;
  setCut: (cut: Cut) => void;
  /** Whether the hero film plays with sound. */
  sound: boolean;
  setSound: (on: boolean) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [toastMessage, setToastMessage] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const [cut, setCut] = useState<Cut>("m");
  const [sound, setSound] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const toast = useCallback((message: string) => {
    setToastMessage(message);
    setToastOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastOn(false), 2600);
  }, []);

  const value = useMemo(
    () => ({ toast, toastMessage, toastOn, cut, setCut, sound, setSound }),
    [toast, toastMessage, toastOn, cut, sound],
  );
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
}
