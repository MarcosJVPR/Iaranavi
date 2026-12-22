"use client";

/** Endless line of words; the list is doubled so the loop is seamless. */
export function Marquee({ words, reverse }: { words: readonly string[]; reverse?: boolean }) {
  const row = [...words, ...words];
  return (
    <div className={reverse ? "mq rev" : "mq"} aria-hidden="true">
      <div>
        {row.map((w, i) => (
          <span key={i}>
            {w}
            <i> ◦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
