"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Subscribes to a CSS media query. Returns `serverValue` during SSR and the
 * first client render, then the live match result.
 */
export function useMediaQuery(query, serverValue = false) {
  const subscribe = useCallback(
    (callback) => {
      if (typeof window === "undefined") return () => {};
      const media = window.matchMedia(query);
      media.addEventListener("change", callback);
      return () => media.removeEventListener("change", callback);
    },
    [query]
  );

  const getSnapshot = () =>
    typeof window === "undefined" ? serverValue : window.matchMedia(query).matches;

  return useSyncExternalStore(subscribe, getSnapshot, () => serverValue);
}

/** True only for devices with a precise pointer that can hover (mouse/trackpad). */
export function useCanHover() {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}
