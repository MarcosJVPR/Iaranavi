"use client";

import { useEffect, useState } from "react";

/** Black curtain with the gold bird and the name, shown once on first load. */
export function Loader() {
  const [out, setOut] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
    const id = setTimeout(() => setOut(true), reduce ? 0 : 1500);
    return () => clearTimeout(id);
  }, []);
  return (
    <div id="ld" aria-hidden="true" className={out ? "out" : undefined}>
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element -- vector logo, nothing to optimise */}
        <img className="lb" src="/media/logo/iaranavi-ave-dorado.svg" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element -- vector logo, nothing to optimise */}
        <img className="ln" src="/media/logo/iaranavi-nombre-dorado.svg" alt="IARANAVI" />
      </div>
    </div>
  );
}
