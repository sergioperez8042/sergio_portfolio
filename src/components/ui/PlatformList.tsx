// Freelance platforms: names are brands, so they stay outside i18n.
const PLATFORMS = [
  { name: "Fiverr", icon: "https://cdn.simpleicons.org/fiverr" },
  { name: "Malt", icon: "https://cdn.simpleicons.org/malt" },
  { name: "Workana", icon: "/platforms/workana.png" },
];

export function PlatformList({ label, className = "" }: { label: string; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-secondary ${className}`}>
      {label}
      {PLATFORMS.map((platform) => (
        <span key={platform.name} className="inline-flex items-center gap-1.5">
          <span aria-hidden="true" className="size-3.5 rounded-sm" style={{ background: `url(${platform.icon}) center / contain no-repeat` }} />
          {platform.name}
        </span>
      ))}
    </p>
  );
}
