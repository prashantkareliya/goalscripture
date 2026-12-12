"use client";

import { useMousePosition } from "@/hooks/useMousePosition";
import { useCanHover } from "@/hooks/useMediaQuery";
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
  const canHover = useCanHover();
  // Touch screens fire emulated mouse events on tap, which would leave the card stuck mid-tilt.
  const interactive = canHover && !reducedMotion;

  const rotateX = pointer.active && interactive ? -pointer.py * maxTiltDeg * 2 : 0;
  const rotateY = pointer.active && interactive ? pointer.px * maxTiltDeg * 2 : 0;
  const scale = pointer.active && interactive ? 1.015 : 1;

  return (
    <div
      onMouseMove={interactive ? onMouseMove : undefined}
      onMouseLeave={interactive ? onMouseLeave : undefined}
      className={cn("perspective-1000 relative", className)}
    >
      <div
        className="preserve-3d relative h-full w-full transition-transform duration-300 ease-out"
        style={{
          transform: `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, 1)`,
        }}
      >
        {children}

        {glare && interactive && (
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
