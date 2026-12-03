"use client";

import { ArrowRight, Download } from "lucide-react";
import { useTranslation } from "@/lib/i18n/LangProvider";
import { ParticlesBackground } from "@/components/effects/ParticlesBackground";
import { StatusPill } from "@/components/ui/StatusPill";
import { Typewriter } from "@/components/ui/Typewriter";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Container } from "@/components/ui/Container";
import { HeroPortrait } from "./HeroPortrait";
import { PlatformList } from "@/components/ui/PlatformList";

export function Hero() {
  const { t } = useTranslation();
  return (
    <section id="hero" className="hash-anchor relative min-h-[88vh] pt-32 pb-20 flex items-center overflow-hidden hero-pattern">
      <ParticlesBackground className="absolute inset-0 w-full h-full z-0" />
      <Container className="relative z-10">
        <div className="hero-layout grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-16 items-center">
          <div className="reveal in">
            <span className="eyebrow">{t.hero.eyebrow}</span>
            <h1 className="hero-name mt-6 text-white-100">
              {t.hero.firstName}{" "}<span className="block accent-gradient-text">{t.hero.lastName}</span>
            </h1>
            <p className="mt-6 text-xl sm:text-2xl font-medium text-white-100">
              {t.hero.line1}{" "}<span className="block text-secondary min-h-[1.5em]"><Typewriter words={[...t.hero.typeWords]} /></span>
            </p>
            <p className="text-[15px] sm:text-base leading-relaxed text-secondary max-w-[55ch] mt-6" dangerouslySetInnerHTML={{ __html: t.hero.sub }} />
            <div className="flex flex-wrap gap-3 mt-8">
              <a href="#projects" className="pill-button pill-button--primary">{t.hero.ctaPrimary}<ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
              <a href="/sergio-rodriguez-cv.pdf" download className="pill-button"><Download className="w-4 h-4" aria-hidden="true" />{t.hero.ctaSecondary}</a>
            </div>
            <div className="mt-7 flex flex-col items-start gap-2"><StatusPill>{t.hero.status}</StatusPill><PlatformList label={t.hero.platforms} className="pl-1" /></div>
            <SocialLinks className="mt-6" />
          </div>
          <HeroPortrait alt={t.hero.portraitAlt} technologies={t.tech.cats.flatMap((category) => category.items)} />
        </div>
      </Container>
    </section>
  );
}
