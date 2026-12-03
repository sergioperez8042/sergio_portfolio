import type { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  lede?: string;
  className?: string;
  children?: ReactNode;
};

export function SectionHeader({ eyebrow, title, lede, className = "", children }: SectionHeaderProps) {
  return (
    <header className={`section-header ${className}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="h2 mt-4 text-white-100">{title}</h2>
        {lede && <p className="mt-5 max-w-[60ch] text-secondary leading-relaxed">{lede}</p>}
      </div>
      {children}
    </header>
  );
}
