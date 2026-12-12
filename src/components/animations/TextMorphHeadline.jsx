"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

export function TextMorphHeadline({ words, intervalMs = 2800, className }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState("visible");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || words.length <= 1) return;

    let swapTimeout;
    const interval = setInterval(() => {
      setPhase("exiting");
      swapTimeout = setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setPhase("visible");
      }, 280);
    }, intervalMs);

    return () => {
      clearInterval(interval);
      if (swapTimeout) clearTimeout(swapTimeout);
    };
  }, [words.length, intervalMs, reducedMotion]);

  const currentWord = words[index] ?? "";

  if (reducedMotion) {
    return <span className={className}>{currentWord}</span>;
  }

  return (
    <span className={cn("perspective-1000 inline-block align-bottom", className)}>
      <span
        className="inline-block transition-all duration-300 ease-out will-change-transform"
        style={{
          opacity: phase === "visible" ? 1 : 0,
          transform:
            phase === "visible"
              ? "translate3d(0, 0, 0) rotateX(0deg)"
              : "translate3d(0, 14px, 0) rotateX(-38deg)",
          filter: phase === "visible" ? "blur(0px)" : "blur(3px)",
        }}
      >
        {currentWord}
      </span>
    </span>
  );
}
