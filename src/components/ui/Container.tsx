import type { HTMLAttributes } from "react";

/** Única fuente del ancho máximo y padding horizontal de la página. */
export function Container({ className = "", ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`mx-auto w-full max-w-[1280px] px-6 sm:px-16 ${className}`} {...props} />;
}
