"use client";

import { useCallback, useState } from "react";

const INITIAL_POINTER = {
  x: 0,
  y: 0,
  px: 0,
  py: 0,
  active: false,
};

export function useMousePosition() {
  const [pointer, setPointer] = useState(INITIAL_POINTER);

  const onMouseMove = useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    setPointer({
      x,
      y,
      px: x / rect.width - 0.5,
      py: y / rect.height - 0.5,
      active: true,
    });
  }, []);

  const onMouseLeave = useCallback(() => {
    setPointer(INITIAL_POINTER);
  }, []);

  return { pointer, onMouseMove, onMouseLeave };
}
