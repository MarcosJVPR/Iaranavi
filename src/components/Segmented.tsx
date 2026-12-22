"use client";

import type { CSSProperties, ReactNode } from "react";

export interface SegOption<V extends string> {
  value: V;
  label: ReactNode;
}

/** Row of toggle buttons where one option is pressed. */
export function Segmented<V extends string>({
  id,
  options,
  value,
  onChange,
  className = "seg",
  style,
  buttonStyle,
}: {
  id?: string;
  options: readonly SegOption<V>[];
  value: V;
  onChange: (value: V) => void;
  className?: string;
  style?: CSSProperties;
  buttonStyle?: CSSProperties;
}) {
  return (
    <div className={className} id={id} style={style}>
      {options.map((o) => (
        <button key={o.value} aria-pressed={o.value === value} style={buttonStyle} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
