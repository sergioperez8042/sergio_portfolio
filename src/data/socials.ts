import { Github, Linkedin, Mail, type LucideIcon } from "lucide-react";

export type Social = {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Brand colour for the icon. */
  color: string;
};

/**
 * Fuente única de socials/contacto. Footer y Contact lo consumen
 * para evitar URLs duplicadas en distintos componentes.
 */
export const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/sergioperez8042",
    icon: Github,
    color: "#F0F6FC",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/sergio-rp-dev",
    icon: Linkedin,
    color: "#0A66C2",
  },
  {
    label: "Email",
    href: "mailto:8042sergi@gmail.com",
    icon: Mail,
    color: "#EA4335",
  },
] as const satisfies readonly Social[];

export const isExternalHref = (href: string): boolean =>
  href.startsWith("http") || href.startsWith("mailto:");
