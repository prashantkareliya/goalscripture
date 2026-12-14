"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Accessible tabs (WAI-ARIA pattern, arrow keys / Home / End). Panels are
 * rendered by the parent, so they can be server components.
 * tabs: [{ label, panel }]
 */
export function Tabs({ tabs, label }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const baseId = useId();

  const onKeyDown = (event) => {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="mx-auto flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-white p-1.5 shadow-[0_10px_30px_-24px_rgba(11,22,56,0.5)] sm:w-fit"
      >
        {tabs.map((tab, idx) => {
          const selected = idx === active;
          return (
            <button
              key={tab.label}
              ref={(el) => (tabRefs.current[idx] = el)}
              type="button"
              role="tab"
              id={`${baseId}-tab-${idx}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${idx}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(idx)}
              className={cn(
                "shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                selected ? "bg-navy text-white shadow-sm" : "text-body hover:text-ink"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab, idx) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${baseId}-panel-${idx}`}
          aria-labelledby={`${baseId}-tab-${idx}`}
          hidden={idx !== active}
          className="mt-10"
        >
          {tab.panel}
        </div>
      ))}
    </>
  );
}
