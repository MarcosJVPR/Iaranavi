"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HOME_SCREENS, type LookScreen } from "@/content/home";
import { useLang } from "@/lib/i18n";
import { useSite } from "@/lib/site";

const HOLD_MS = 5000;

/** Pictures that take turns with a slow fade; with reduced motion the first one stays. */
function Slides({
  slides,
  priority,
}: {
  slides: NonNullable<LookScreen["slides"]>;
  priority: boolean;
}) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (
      slides.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const id = window.setInterval(
      () => setShown((i) => (i + 1) % slides.length),
      HOLD_MS,
    );
    return () => window.clearInterval(id);
  }, [slides.length]);
  return (
    <>
      {slides.map((sl, i) => (
        <div key={sl.src} className={i === shown ? "scrsl on" : "scrsl"}>
          <Image
            className="scrtall"
            src={sl.src}
            alt=""
            fill
            priority={priority && i === 0}
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: sl.position }}
          />
          {/* Wide screens get the landscape take of the same shot. */}
          <Image
            className="scrwide"
            src={sl.wide}
            alt=""
            fill
            priority={priority && i === 0}
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      ))}
      {slides.length > 1 && (
        <div className="scrdots" style={{ ["--d" as string]: `${HOLD_MS}ms` }}>
          {slides.map((sl, i) => (
            <i key={sl.src} className={i === shown ? "on" : undefined}>
              <b />
            </i>
          ))}
        </div>
      )}
    </>
  );
}

/** Home opening: a run of full-screen pictures, each with one line, one title and one link. */
export function LookScreens() {
  const { pick } = useLang();
  const { setCut } = useSite();
  return (
    <>
      {HOME_SCREENS.map((s, i) => {
        const Title = i === 0 ? "h1" : "h2";
        const seal = s.kind === "seal";
        return (
          <section
            key={s.id}
            id={i === 0 ? "hero" : undefined}
            className={`scr scr-${s.id}${seal ? " seal" : ""}`}
            data-hdr="dark"
          >
            <div className="scrimg" aria-hidden="true">
              {s.slides ? (
                <Slides slides={s.slides} priority={i === 0} />
              ) : (
                <Image
                  src={s.src}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes={seal ? "(max-width:820px) 80vw, 520px" : "100vw"}
                  style={{
                    objectFit: seal ? "contain" : "cover",
                    objectPosition: s.position ?? "50% 50%",
                    transform: s.zoom ? `scale(${s.zoom})` : undefined,
                    transformOrigin: s.zoom ? (s.zoomOrigin ?? "20% 0") : undefined,
                  }}
                />
              )}
            </div>
            <p className="screy">{pick(s.eyebrow)}</p>
            <Title className="scrti">{pick(s.title)}</Title>
            <Link
              href="/huehanna"
              className={s.linkStyle === "button" ? "scrbtn" : "ulink"}
              onClick={s.cut ? () => setCut(s.cut!) : undefined}
            >
              {pick(s.link)}
            </Link>
          </section>
        );
      })}
    </>
  );
}
