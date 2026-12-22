"use client";

import { useEffect, useState } from "react";

export interface Remaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function remaining(target: Date): Remaining {
  let d = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(d / 864e5);
  d -= days * 864e5;
  const hours = Math.floor(d / 36e5);
  d -= hours * 36e5;
  const minutes = Math.floor(d / 6e4);
  const seconds = Math.floor((d - minutes * 6e4) / 1e3);
  return { days, hours, minutes, seconds };
}

/** Time left until `target`, ticking every second. Null until mounted, so server and browser render the same. */
export function useCountdown(target: Date): Remaining | null {
  const [left, setLeft] = useState<Remaining | null>(null);
  useEffect(() => {
    const tick = () => setLeft(remaining(target));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return left;
}
