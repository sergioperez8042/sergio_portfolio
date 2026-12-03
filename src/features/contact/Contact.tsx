"use client";

import { useState } from "react";
import { Mail, MapPin, Clock, Send } from "lucide-react";
import { useTranslation } from "@/lib/i18n/LangProvider";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { GlassButton } from "@/components/ui/GlassButton";
import { PlatformList } from "@/components/ui/PlatformList";
import { useContactForm } from "./useContactForm";

const ICONS = { mail: Mail, pin: MapPin, clock: Clock } as const;
const FIELD_CLASS = "w-full min-w-0 px-4 py-3 rounded-xl bg-tertiary border border-line-strong text-white-100 focus-visible:outline-2 focus-visible:outline-accent transition-colors";

export function Contact() {
  const { t } = useTranslation();
  const c = t.contact;
  const [intent, setIntent] = useState<string | null>(null);
  const { form, status, handleChange, handleSubmit } = useContactForm({ intent });
  const isSubmitting = status === "submitting";

  return (
    <Section id="contact">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr_1fr] reveal">
        <SectionHeader eyebrow={c.eyebrow} title={c.title} lede={c.lede} />
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5 content-start" noValidate>
          <fieldset className="sm:col-span-2 min-w-0">
            <legend className="text-xs font-semibold mb-3">{c.form.intent}</legend>
            <div className="grid grid-cols-2 gap-2">
              {c.intents.map((option) => (
                <button key={option} type="button" aria-pressed={intent === option} onClick={() => setIntent(option)}
                  className={`p-3 text-xs leading-5 text-left rounded-xl border transition-colors ${intent === option ? "border-accent bg-card-hover text-white-100" : "border-line-strong bg-tertiary text-secondary hover:border-accent"}`}>
                  {option}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-col gap-2 min-w-0">
            <label htmlFor="contact-name" className="text-xs font-semibold">{c.form.name}</label>
            <input id="contact-name" type="text" name="name" value={form.name} onChange={handleChange} placeholder={c.form.nameP} required autoComplete="name" className={FIELD_CLASS} />
          </div>
          <div className="flex flex-col gap-2 min-w-0">
            <label htmlFor="contact-email" className="text-xs font-semibold">{c.form.email}</label>
            <input id="contact-email" type="email" name="email" value={form.email} onChange={handleChange} placeholder={c.form.emailP} required autoComplete="email" className={FIELD_CLASS} />
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="contact-message" className="text-xs font-semibold">{c.form.message}</label>
            <textarea id="contact-message" rows={6} name="message" value={form.message} onChange={handleChange} placeholder={c.form.messageP} required className={`${FIELD_CLASS} min-h-32 resize-y`} />
          </div>
          <div className="sm:col-span-2"><GlassButton type="submit" disabled={isSubmitting} icon={Send} label={isSubmitting ? c.form.sending : c.form.submit} /></div>
        </form>
        <Card className="p-6 self-start">
          <dl className="space-y-6">
            {c.info.map((row) => {
              const Icon = ICONS[row.icon as keyof typeof ICONS];
              return <div key={row.lbl} className="flex items-start gap-3">
                <Icon className="size-5 shrink-0 text-accent mt-1" aria-hidden="true" />
                <div className="min-w-0"><dt className="text-xs text-secondary mb-1">{row.lbl}</dt><dd className="text-sm leading-6 break-words">{row.icon === "mail" ? <a href={`mailto:${row.val}`}>{row.val}</a> : row.val}</dd></div>
              </div>;
            })}
          </dl>
          <PlatformList label={t.hero.platforms} className="mt-6 pt-5 border-t border-line" />
        </Card>
      </div>
    </Section>
  );
}
