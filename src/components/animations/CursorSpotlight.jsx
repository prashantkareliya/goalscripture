"use client";

import { useMousePosition } from "@/hooks/useMousePosition";
import { useCanHover } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

export function CursorSpotlight({ children, className, tone = "sage" }) {
  const { pointer, onMouseMove, onMouseLeave } = useMousePosition();
  const reducedMotion = useReducedMotion();
  const canHover = useCanHover();
  const interactive = canHover && !reducedMotion;

  const color =
    tone === "sage" ? "rgba(96, 140, 255, 0.2)" : "rgba(46, 78, 255, 0.14)";

  return (
    <div
      onMouseMove={interactive ? onMouseMove : undefined}
      onMouseLeave={interactive ? onMouseLeave : undefined}
      className={cn("relative overflow-hidden", className)}
    >
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: pointer.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${pointer.x}px ${pointer.y}px, ${color}, transparent 75%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
