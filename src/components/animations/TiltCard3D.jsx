"use client";

import { useMousePosition } from "@/hooks/useMousePosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

export function TiltCard3D({
  children,
  maxTiltDeg = 7,
  className,
  glare = true,
}) {
  const { pointer, onMouseMove, onMouseLeave } = useMousePosition();
  const reducedMotion = useReducedMotion();

  const rotateX = pointer.active && !reducedMotion ? -pointer.py * maxTiltDeg * 2 : 0;
  const rotateY = pointer.active && !reducedMotion ? pointer.px * maxTiltDeg * 2 : 0;
  const scale = pointer.active && !reducedMotion ? 1.015 : 1;

  return (
    <div
      onMouseMove={reducedMotion ? undefined : onMouseMove}
      onMouseLeave={reducedMotion ? undefined : onMouseLeave}
      className={cn("perspective-1000 relative", className)}
    >
      <div
        className="preserve-3d relative h-full w-full transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, 1)`,
        }}
      >
        {children}

        {glare && !reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: pointer.active ? 0.55 : 0,
              background: `radial-gradient(circle 260px at ${pointer.x}px ${pointer.y}px, rgba(255, 253, 249, 0.42), transparent 72%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}
