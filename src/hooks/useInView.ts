"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Becomes true the first time the element is at least `threshold` visible.
 * `resetKey` replays the reveal (the site replays word animations when the language changes).
 */
export function useInView<T extends Element>(threshold = 0.2, resetKey?: unknown): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setInView(false);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, resetKey]);

  return [ref, inView];
}
