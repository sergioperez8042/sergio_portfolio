"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useTranslation } from "@/lib/i18n/LangProvider";
import { isExternalHref } from "@/data/socials";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Wordmark } from "@/components/ui/Wordmark";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const { t } = useTranslation();
  const f = t.footer;
  const [navigation, cases] = f.cols;
  const services = { title: t.services.eyebrow, links: t.services.items.map((service) => ({ label: service.title, href: "#services" })) };
  const columns = [navigation, services, cases];
  const footerRef = useRef<HTMLElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  // Show the back-to-top button only once the footer scrolls into view.
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setAtEnd(entry?.isIntersecting ?? false));
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="border-t border-line bg-black-200">
      <a href="#main" aria-label={f.backToTop} title={f.backToTop} className={`social-icon-button fixed bottom-6 right-6 z-40 rounded-full bg-black-200 transition-all duration-300 ${atEnd ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-3"}`} tabIndex={atEnd ? 0 : -1} aria-hidden={!atEnd}>
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </a>
      <Container className="pt-14 pb-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] pb-10">
          <div>
            <a href="#main" className="inline-flex items-center gap-3 mb-4"><Logo size={32} /><Wordmark /></a>
            <p className="text-sm leading-7 text-secondary max-w-[36ch] mb-6">{f.tagline}</p>
            <h2 className="sr-only">{f.socialTitle}</h2>
            <SocialLinks />
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-xs uppercase tracking-widest font-semibold mb-5">{column.title}</h2>
              <ul className="space-y-3">{column.links.map((link) => {
                const external = isExternalHref(link.href);
                return <li key={link.label}><a className="text-sm text-secondary hover:text-white-100" href={link.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{link.label}</a></li>;
              })}</ul>
            </div>
          ))}
        </div>
        <div className="border-t border-line pt-6 flex flex-col sm:flex-row sm:justify-between gap-3 text-xs text-secondary"><span>{f.copyright}</span><span>{f.madeIn}</span></div>
      </Container>
    </footer>
  );
}
