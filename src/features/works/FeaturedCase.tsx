"use client";

import Image from "next/image";
import { ArrowRight,ArrowUpRight } from "lucide-react";
import { useTranslation } from "@/lib/i18n/LangProvider";

export function FeaturedCase() {
  const { t }=useTranslation();
  const f=t.works.featured;
  return (
    <article className="portfolio-card group overflow-hidden flex flex-col">
      <div className="relative aspect-[16/10] border-b border-line overflow-hidden">
        <Image src="/projects/sophia.png" alt={`${t.works.imageAlt} Sophia Cosmetic`} fill sizes="(max-width: 1023px) 100vw, 360px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="p-6 flex flex-col gap-4 flex-1">
        <span className="text-[10px] uppercase tracking-[0.16em] text-secondary">{f.tag}</span>
        <div className="flex items-start gap-3 justify-between">
          <h3 className="text-lg font-semibold leading-snug">{f.title}</h3>
          <a href={f.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${f.ctaLive}: Sophia Cosmetic`} className="project-link">
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <p className="text-sm text-secondary leading-relaxed">{f.lede}</p>
        <div className="grid grid-cols-2 gap-3 border-y border-line py-4">
          {f.results.map((r) => <div key={r.lbl}>
            <div className="text-xl font-semibold">{r.num}<span className="text-sm">{r.unit}</span>
            </div>
            <div className="text-xs text-secondary">{r.lbl}</div>
          </div>)}
        </div>
        <div className="flex flex-wrap gap-1.5">{f.stack.map((s) => <span key={s} className="project-tag">{s}</span>)}</div>
        <a href={f.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-accent">{t.works.sourceLabel}</a>
        <a href="#case-study" className="inline-flex items-center gap-2 text-sm mt-auto pt-2">{f.ctaCase}<ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
