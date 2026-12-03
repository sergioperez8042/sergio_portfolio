import Image from "next/image";
import type { TechItem } from "@/data/i18n";

// Brand colours (simpleicons), Next.js forced white so it shows on black.
const CHIPS = [
  { slug: "react", color: "61DAFB" },
  { slug: "nextdotjs", color: "FFFFFF" },
  { slug: "typescript", color: "3178C6" },
  { slug: "odoo", color: "A24689" },
];

export function HeroPortrait({ alt, technologies }: { alt: string; technologies: readonly TechItem[] }) {
  const chips = CHIPS.flatMap(({ slug, color }) => {
    const tech = technologies.find((item) => item.slug === slug);
    return tech ? [{ ...tech, color }] : [];
  });
  return (
    <div className="portrait-stage reveal in">
      <span className="portrait-ring" aria-hidden="true" />
      <span className="portrait-ring portrait-ring--outer" aria-hidden="true" />
      <div className="portrait-frame">
        <Image src="/me.png" alt={alt} fill sizes="(max-width: 1023px) 80vw, 460px" preload className="object-cover object-top" />
      </div>
      {chips.map((chip, index) => (
        <span key={chip.slug} className={`float-chip portrait-chip portrait-chip--${index + 1} ${index % 2 ? "float-b" : "float-a"}`} style={{ borderColor: `#${chip.color}66`, color: `#${chip.color}` }}>
          <span aria-hidden="true" className="h-4 w-4" style={{ background: `url(https://cdn.simpleicons.org/${chip.slug}/${chip.color}) center / contain no-repeat` }} />{chip.name}
        </span>
      ))}
    </div>
  );
}
