"use client";

import { useTranslation } from "@/lib/i18n/LangProvider";

/** "Sergio Rodríguez" — el apellido se oculta bajo sm y va en gris. */
export function Wordmark() {
  const { t } = useTranslation();
  return (
    <span className="text-base font-semibold tracking-tight text-white-100">
      {t.hero.firstName}
      <span className="hidden text-secondary sm:inline"> {t.hero.lastName}</span>
    </span>
  );
}
