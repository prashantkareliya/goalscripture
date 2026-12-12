"use client";

import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

const HIDDEN_TRANSFORMS = {
  up: "translate3d(0, 28px, 0) scale(0.98)",
  down: "translate3d(0, -28px, 0) scale(0.98)",
  left: "translate3d(32px, 0, 0)",
  right: "translate3d(-32px, 0, 0)",
  "scale-rotate": "translate3d(0, 20px, 0) scale(0.93) rotate(-1.5deg)",
  "tilt-up": "perspective(900px) translate3d(0, 26px, 0) rotateX(8deg)",
};

export function RevealOnScroll({
  children,
  variant = "up",
  delayMs = 0,
  durationMs = 650,
  className,
}) {
  const { ref, inView } = useInView();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      className={cn("will-change-transform", className)}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView
          ? "perspective(900px) translate3d(0, 0, 0) scale(1) rotate(0deg) rotateX(0deg)"
          : HIDDEN_TRANSFORMS[variant],
        transitionProperty: "opacity, transform",
        transitionDuration: `${durationMs}ms`,
        transitionDelay: `${delayMs}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {children}
    </div>
  );
}
