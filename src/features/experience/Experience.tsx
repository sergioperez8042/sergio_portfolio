"use client";

import Image from "next/image";
import { useTranslation } from "@/lib/i18n/LangProvider";
import type { ExpItem } from "@/data/i18n";
import { Section } from "@/components/ui/Section";

function ExpCard({ item, nowLabel }: { item: ExpItem; nowLabel: string }) {
  return (
    <div
      className="portfolio-card relative p-6 sm:p-7 overflow-hidden"
    >
      <div className="flex items-center gap-4 mb-4 relative z-10">
        <span
          className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden"
          style={{
            background: item.iconBg,
            border: "1px solid var(--color-line-strong)",
          }}
          aria-hidden="true"
        >
          <Image
            src={item.icon}
            alt=""
            width={28}
            height={28}
            className="object-contain"
          />
        </span>
        <div className="flex-1 min-w-0">
          <div className="text-[17px] font-bold tracking-tight text-white-100">
            {item.role}
          </div>
          <div className="text-[13px] text-secondary mt-0.5">
            {item.company}
            <span className="mx-2 opacity-50">·</span>
            {item.date}
          </div>
        </div>
        {item.now ? (
          <span
            className="text-[10px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 rounded-full"
            style={{
              background: "var(--color-black-100)",
              color: "var(--color-accent)",
              border: "1px solid var(--color-line-strong)",
            }}
          >
            {nowLabel}
          </span>
        ) : null}
      </div>

      <ul className="list-none m-0 mb-4 p-0 flex flex-col gap-2 relative z-10">
        {item.points.map((p, i) => (
          <li
            key={i}
            className="text-[14px] leading-[1.65] text-white-100/85 pl-4 relative"
          >
            <span
              className="absolute left-0 top-[9px] w-1.5 h-px"
              style={{ background: "var(--color-accent)" }}
              aria-hidden="true"
            />
            {p}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-1.5 relative z-10">
        {item.chips.map((chip) => (
          <span
            key={chip}
            className="project-tag"
          >
            {chip}
          </span>
        ))}
      </div>


    </div>
  );
}

export function Experience() {
  const { t } = useTranslation();
  return (
    <Section id="work">
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-10 lg:gap-20">
        <aside className="lg:sticky lg:top-32 self-start reveal">
          <span className="eyebrow">{t.exp.eyebrow}</span>
          <h2 className="h2 mt-4 mb-4 text-white-100">{t.exp.title}</h2>
          <p className="text-[15px] leading-[1.7] text-secondary">
            {t.exp.lede}
          </p>
        </aside>

        <div className="flex flex-col gap-5 reveal">
          {t.exp.items.map((item) => (
            <ExpCard
              key={`${item.company}-${item.date}`}
              item={item}
              nowLabel={t.exp.now}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
