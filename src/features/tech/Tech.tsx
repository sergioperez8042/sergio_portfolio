"use client";

import { useTranslation } from "@/lib/i18n/LangProvider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export function Tech() {
  const { t } = useTranslation();
  const technologies = Array.from(new Map(t.tech.cats.flatMap((category) =>
    category.items.map((item) => [item.name, { ...item, category: category.title }] as const),
  )).values());

  return (
    <Section id="tech">
      <SectionHeader eyebrow={t.tech.eyebrow} title={t.tech.title} lede={t.tech.lede} />
      <div className="mt-10 grid gap-12 lg:grid-cols-2 reveal">
        <div>
          <p className="text-sm text-secondary mb-8">{t.skills.note}</p>
          <div className="space-y-7">
            {t.skills.bars.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between gap-4 text-sm mb-3"><span>{skill.name}</span><span className="text-secondary">{skill.value}%</span></div>
                <div role="meter" aria-label={skill.name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={skill.value} className="h-1 rounded-full bg-tertiary overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-accent to-accent-dim" style={{ width: `${skill.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 content-start">
          {technologies.map((tech) => (
            <Card key={tech.name} className="flex flex-col items-center justify-center gap-3 p-3 text-center" title={tech.category}>
              <span aria-hidden="true" className="size-7" style={{ background: `url(https://cdn.simpleicons.org/${tech.slug}${tech.hex ? `/${tech.hex}` : ""}) center / contain no-repeat` }} />
              <span className="text-xs leading-5">{tech.name}</span>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
