import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = { id: string; className?: string; children: ReactNode };

export function Section({ id, className = "", children }: SectionProps) {
  return (
    <section id={id} className={`hash-anchor relative py-20 lg:py-28 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
