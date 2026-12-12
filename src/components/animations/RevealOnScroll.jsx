"use client";

import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

/** A short, subtle fade-up the first time content scrolls into view. */
export function RevealOnScroll({
  children,
  delayMs = 0,
  className,
  as: Tag = "div",
}) {
  const { ref, inView } = useInView();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Tag
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-500 ease-out",
        inView ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
        className
      )}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </Tag>
  );
}
