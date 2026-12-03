type LogoProps = {
  size?: number;
  className?: string;
};

/**
 * Monograma "SR": tile oscuro con borde fino y dos letras geométricas
 * dibujadas como paths (no <text>) para que se vea igual en todas partes.
 * La "R" va en gris para crear una marca bicolor.
 */
export function Logo({ size = 32, className }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Sergio"
      className={className}
    >
      <rect x="0.5" y="0.5" width="63" height="63" rx="16" fill="var(--color-card)" stroke="var(--color-border-strong)" />
      <g strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {/* S */}
        <path
          d="M28 21.5C28 19 26 17.5 22.5 17.5C19 17.5 16.5 19.2 16.5 22C16.5 27.5 28.5 25.5 28.5 32.5C28.5 35.5 26 37 22.5 37C19 37 16.5 35.3 16.5 32.8"
          stroke="var(--color-white-100)"
          transform="translate(0 4.5)"
        />
        {/* R */}
        <path
          d="M36 41.5V22.5H42.5C45.5 22.5 47.5 24.3 47.5 27C47.5 29.7 45.5 31.5 42.5 31.5H36M42.5 31.5L48 41.5"
          stroke="var(--color-secondary)"
          transform="translate(0 0)"
        />
      </g>
    </svg>
  );
}
