"use client";

import Image from "next/image";
import Link from "next/link";
import { HOME_SCREENS } from "@/content/home";
import { useLang } from "@/lib/i18n";
import { useSite } from "@/lib/site";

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
          <section key={s.id} id={i === 0 ? "hero" : undefined} className={`scr${seal ? " seal" : ""}${s.belowHeader ? " below" : ""}`}>
            <div className="scrimg" aria-hidden="true">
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
                  transformOrigin: s.zoom ? "52% 44%" : undefined,
                }}
              />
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
