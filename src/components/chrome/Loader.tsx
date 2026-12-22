"use client";

import { useEffect, useState } from "react";

/** Black curtain with three gold dots and the name, shown once on first load. */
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
        <div className="wk">
          <i />
          <i />
          <i />
        </div>
        <div className="w">IARANAVI</div>
      </div>
    </div>
  );
}
