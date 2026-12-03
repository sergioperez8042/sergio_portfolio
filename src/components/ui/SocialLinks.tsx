import { SOCIALS } from "@/data/socials";

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {SOCIALS.map(({ label, href, icon: Icon, color }) => (
        <a key={label} href={href} aria-label={label} className="social-icon-button" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          <Icon className="h-4 w-4" style={{ color }} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
