"use client";

import { useLang } from "@/lib/i18n";
import { useSite } from "@/lib/site";

export function SoundButton() {
  const { t } = useLang();
  const { sound, setSound } = useSite();
  return (
    <button className={sound ? "snd on" : "snd"} onClick={() => setSound(!sound)} aria-pressed={sound}>
      <span className="eq">
        <i />
        <i />
        <i />
      </span>
      <span className="sl">{sound ? t("Sound on", "Sonido on") : t("Sound off", "Sonido off")}</span>
    </button>
  );
}
