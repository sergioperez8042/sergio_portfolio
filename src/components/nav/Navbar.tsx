"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useTranslation } from "@/lib/i18n/LangProvider";
import { LangToggle } from "@/components/ui/LangToggle";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Wordmark } from "@/components/ui/Wordmark";

const SECTION_IDS = ["hero", "about", "services", "tech", "work", "projects", "contact"];

export function Navbar() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const current = SECTION_IDS.filter((id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 150;
      }).at(-1);
      setActive(current ?? "hero");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "about", label: t.nav.about },
    { id: "work", label: t.nav.work },
    { id: "projects", label: t.nav.projects },
  ];
  const closeMenu = () => setOpen(false);

  return (
    <nav
      className="portfolio-nav fixed top-0 inset-x-0 z-30 border-b border-[var(--color-border)] bg-primary/90 backdrop-blur-xl"
      aria-label={t.nav.label}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          closeMenu();
          menuButton.current?.focus();
        }
      }}
    >
      <Container className="relative flex items-center justify-between gap-5 py-4">
        <a href="#hero" aria-label={t.nav.homeLabel} className="inline-flex items-center gap-2.5" onClick={closeMenu}>
          <Logo size={30} />
          <Wordmark />
        </a>
        <ul className="hidden lg:flex items-center gap-5 xl:gap-9 absolute left-1/2 -translate-x-1/2">
          {links.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className="nav-link" aria-current={active === link.id ? "location" : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <LangToggle className="hidden sm:inline-flex" />
          <a href="#contact" className="pill-button pill-button--spin hidden sm:inline-flex text-xs">
            {t.nav.cta}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden social-icon-button"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
        {open && (
          <div id="mobile-menu" className="lg:hidden absolute top-full inset-x-4 portfolio-card p-4">
            <ul className="flex flex-col gap-1">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={closeMenu}
                    className="nav-link block p-3"
                    aria-current={active === link.id ? "location" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-3 pt-4 mt-3 border-t border-[var(--color-border)]">
              <LangToggle />
              <a href="#contact" onClick={closeMenu} className="pill-button">
                {t.nav.cta}<ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}
