"use client";

import { useMousePosition } from "@/hooks/useMousePosition";
import { useCanHover } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

export function MagneticButton({ children, strength = 18, className }) {
  const { pointer, onMouseMove, onMouseLeave } = useMousePosition();
  const reducedMotion = useReducedMotion();
  const canHover = useCanHover();
  const interactive = canHover && !reducedMotion;

  const tx = pointer.active && interactive ? pointer.px * strength : 0;
  const ty = pointer.active && interactive ? pointer.py * strength : 0;

  return (
    <div
      onMouseMove={interactive ? onMouseMove : undefined}
      onMouseLeave={interactive ? onMouseLeave : undefined}
      className={cn("inline-block transition-transform duration-300 ease-out", className)}
      style={{
        transform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`,
      }}
    >
      {children}
    </div>
  );
}
