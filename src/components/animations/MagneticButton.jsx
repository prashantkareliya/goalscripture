"use client";

import { useMousePosition } from "@/hooks/useMousePosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

export function MagneticButton({ children, strength = 18, className }) {
  const { pointer, onMouseMove, onMouseLeave } = useMousePosition();
  const reducedMotion = useReducedMotion();

  const tx = pointer.active && !reducedMotion ? pointer.px * strength : 0;
  const ty = pointer.active && !reducedMotion ? pointer.py * strength : 0;

  return (
    <div
      onMouseMove={reducedMotion ? undefined : onMouseMove}
      onMouseLeave={reducedMotion ? undefined : onMouseLeave}
      className={cn("inline-block transition-transform duration-300 ease-out", className)}
      style={{
        transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`,
      }}
    >
      {children}
    </div>
  );
}
