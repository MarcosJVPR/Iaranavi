"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Scroll-pinned section: writes the scroll progress through the section (0 to 1)
 * into the `--p` CSS variable on every frame, without re-rendering, and returns
 * which of `steps` equal parts is active.
 */
export function usePinProgress<T extends HTMLElement>(steps: number): [RefObject<T | null>, number] {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let ticking = false;
    const frame = () => {
      ticking = false;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const len = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / len));
      el.style.setProperty("--p", p.toFixed(4));
      setStep(Math.min(steps - 1, Math.floor(p * steps)));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    };
    frame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", frame);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", frame);
    };
  }, [steps]);

  return [ref, step];
}
