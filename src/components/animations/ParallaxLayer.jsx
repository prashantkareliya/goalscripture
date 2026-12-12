"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

export function ParallaxLayer({
  children,
  speed = -0.08,
  rotateDeg = 0,
  className,
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);
  const reducedMotion = useReducedMotion();
  // Below lg the layer is stacked under other content, so drifting it would
  // push it into neighbouring sections.
  const isWide = useMediaQuery("(min-width: 1024px)");
  const disabled = reducedMotion || !isWide;

  useEffect(() => {
    if (disabled) return;
    let rafId = 0;

    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elCenter = rect.top + rect.height / 2;
      setOffset((elCenter - viewportCenter) * speed);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [speed, disabled]);

  if (disabled) {
    return <div className={className}>{children}</div>;
  }

  const rotation = rotateDeg ? (offset / 120) * rotateDeg : 0;

  return (
    <div
      ref={ref}
      className={cn("will-change-transform", className)}
      style={{
        transform: `translate3d(0, ${offset.toFixed(1)}px, 0) rotate(${rotation.toFixed(2)}deg)`,
      }}
    >
      {children}
    </div>
  );
}
