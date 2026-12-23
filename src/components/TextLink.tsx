"use client";

import Link from "next/link";
import type { MouseEventHandler } from "react";
import { useLang } from "@/lib/i18n";

/** Underlined text link in both languages. */
export function TextLink({ href, en, es, onClick }: { href: string; en: string; es: string; onClick?: MouseEventHandler }) {
  const { t } = useLang();
  return (
    <Link className="ulink" href={href} onClick={onClick}>
      {t(en, es)}
    </Link>
  );
}
