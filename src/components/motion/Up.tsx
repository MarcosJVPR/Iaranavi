"use client";

import type { ComponentPropsWithoutRef, ElementType } from "react";
import { useInView } from "@/hooks/useInView";

type UpProps<T extends ElementType> = { as?: T; className?: string } & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

/** Fades and lifts its content in the first time it scrolls into view. */
export function Up<T extends ElementType = "div">({ as, className, ...rest }: UpProps<T>) {
  const Tag: ElementType = as ?? "div";
  const [ref, inView] = useInView<HTMLElement>();
  const cls = ["up", className, inView && "in"].filter(Boolean).join(" ");
  return <Tag ref={ref} className={cls} {...rest} />;
}
