import Image from "next/image";
import { FilmStrip } from "@/components/home/FilmStrip";
import { HeroLook } from "@/components/home/HeroLook";
import { HomeMarquee } from "@/components/home/HomeMarquee";
import { KnitZoom } from "@/components/home/KnitZoom";
import { LegendEntry } from "@/components/home/LegendEntry";
import { LookScreens } from "@/components/home/LookScreens";
import { ProductPair } from "@/components/home/ProductPair";
import { SplitText } from "@/components/motion/SplitText";
import { MARQUEE_HOUSE } from "@/content/marquee";
import { Marquee } from "@/components/motion/Marquee";
import { TextLink } from "@/components/TextLink";

const storyStyle = { fontSize: "clamp(26px,3.6vw,44px)", marginBottom: 22 };

export default function HomePage() {
  return (
    <main id="inicio">
      <LookScreens />
      <ProductPair />
      <HeroLook />
      <LegendEntry />
      <HomeMarquee />
      <KnitZoom />
      <FilmStrip />

      <section className="split dark">
        <div className="film">
          <Image
            className="bg drift"
            src="/media/mapa-pintado.jpg"
            alt=""
            fill
            sizes="(max-width:820px) 100vw, 50vw"
            style={{ objectFit: "cover", filter: "brightness(.8)" }}
          />
          <div className="bg" style={{ background: "linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.55))" }} />
        </div>
        <div className="txt">
          <SplitText
            style={storyStyle}
            en="The ye'kwana call those who come from outside *iaranavi*."
            es="Los ye'kwana llaman *iaranavi* a los que vienen de fuera."
          />
          <SplitText style={storyStyle} en="We do not rewrite the Watunna. We listen." es="Nosotros no reescribimos el Watunna. Lo escuchamos." />
          <SplitText
            style={{ ...storyStyle, marginBottom: 30 }}
            en="And we carry their voices *beyond the jungle*."
            es="Y hacemos que sus voces se oigan *más allá de la selva*."
          />
          <div>
            <TextLink href="/casa" en="Ättä" es="Ättä" />
          </div>
        </div>
      </section>

      <Marquee words={MARQUEE_HOUSE} reverse />
    </main>
  );
}
