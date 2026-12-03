"use client";

import { Briefcase, CalendarCheck, Download, GraduationCap, Globe2, MapPin, Monitor } from "lucide-react";
import { useTranslation } from "@/lib/i18n/LangProvider";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HeroMeta } from "@/features/hero/HeroMeta";

const META_ICONS = [MapPin, Globe2, Monitor, CalendarCheck, Briefcase, GraduationCap];

export function About() {
  const { t } = useTranslation();
  return (
    <Section id="about">
      <div className="about-layout grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-20 items-center">
        <div className="reveal">
          <SectionHeader eyebrow={t.about.eyebrow} title={t.about.title} />
          <div className="mt-7 space-y-5">
            {t.about.paragraphs.map((paragraph) => <p key={paragraph} className="text-[15px] leading-relaxed text-secondary" dangerouslySetInnerHTML={{ __html: paragraph }} />)}
          </div>
          <HeroMeta items={t.hero.meta} />
          <a href="/sergio-rodriguez-cv.pdf" download className="pill-button mt-8"><Download className="h-4 w-4" aria-hidden="true" />{t.hero.ctaSecondary}</a>
        </div>
        <Card className="reveal p-6 sm:p-8">
          <dl className="divide-y divide-[var(--color-border)]">
            {t.about.meta.map((item, index) => {
              const Icon = META_ICONS[index % META_ICONS.length] ?? MapPin;
              return <div key={item.lbl} className="flex items-center gap-4 py-5 first:pt-0 last:pb-0"><span className="icon-box"><Icon className="h-5 w-5" aria-hidden="true" /></span><div className="min-w-0"><dt className="text-xs uppercase tracking-widest text-secondary">{item.lbl}</dt><dd className="mt-1.5 text-sm font-medium text-white-100">{item.val}</dd></div></div>;
            })}
          </dl>
        </Card>
      </div>
    </Section>
  );
}
