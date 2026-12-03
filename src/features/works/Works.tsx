"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useTranslation } from "@/lib/i18n/LangProvider";
import { Section } from "@/components/ui/Section";
import { SOCIALS } from "@/data/socials";
import { FeaturedCase } from "./FeaturedCase";

export function Works() {
  const { t }=useTranslation();
  return (
    <Section id="projects">
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 mb-12 reveal">
        <div>
          <span className="eyebrow">{t.works.eyebrow}</span>
          <h2 className="h2 mt-4">{t.works.title}</h2>
          <p className="text-secondary text-sm leading-relaxed max-w-xl mt-5">{t.works.lede}</p>
        </div>
        <a href={SOCIALS[0].href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm self-start shrink-0 hover:bg-tertiary">{t.works.viewAll}<ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
        <FeaturedCase />
        {t.works.others.map((p) => (
          <article key={p.name} className="portfolio-card group overflow-hidden flex flex-col">
            <div className="relative aspect-[16/10] border-b border-line overflow-hidden">
              {p.image ? (
                <Image src={p.image} alt={`${t.works.imageAlt} ${p.name}`} fill sizes="(max-width: 1023px) 100vw, 360px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              ) : (
                <div className="absolute inset-0 grid place-items-center hero-pattern">
                  {p.logo ? <Image src={p.logo} alt="" width={72} height={72} className="size-18 object-contain" /> : null}
                  <span className="absolute left-4 bottom-4 project-tag">{t.works.privateClient}</span>
                </div>
              )}
            </div>
            <div className="p-6 flex flex-col gap-4 flex-1">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold leading-snug">{p.name}</h3>{p.liveUrl? <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${t.works.openProject}: ${p.name}`} className="project-link">
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>:null}</div>
              <p className="text-sm leading-relaxed text-secondary">{p.desc}</p>
              {p.sourceUrl ? <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-accent">{t.works.sourceLabel}</a> : null}
              <div className="flex flex-wrap gap-1.5 mt-auto">{p.tags.map((tag) => <span key={tag} className="project-tag">{tag}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
