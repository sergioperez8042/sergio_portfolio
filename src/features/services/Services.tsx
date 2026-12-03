"use client";

import { ArrowUpRight, Code2, Smartphone, Database, Workflow } from "lucide-react";
import { useTranslation } from "@/lib/i18n/LangProvider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

const ICONS = [Code2, Smartphone, Database, Workflow];

export function Services() {
  const { t } = useTranslation();
  return (
    <Section id="services">
      <SectionHeader eyebrow={t.services.eyebrow} title={t.services.title} />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 reveal">
        {t.services.items.map((service, index) => {
          const Icon = ICONS[index] ?? Code2;
          return (
            <Card key={service.title} className="p-6 flex flex-col items-start">
              <span className="border border-line-strong rounded-xl p-3 text-accent"><Icon className="size-6" aria-hidden="true" /></span>
              <h3 className="text-lg font-semibold mt-6">{service.title}</h3>
              <p className="text-sm leading-7 text-secondary mt-3 mb-6">{service.text}</p>
              <a href="#contact" className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-accent">
                {t.services.cta}<ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
