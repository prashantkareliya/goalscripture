"use client";

import { useId, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TECHNOLOGIES } from "@/data/company";
import { cn } from "@/lib/cn";

/** Technologies grouped into tabs (WAI-ARIA tabs pattern with arrow-key support). */
export function TechnologiesSection() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const baseId = useId();

  const onKeyDown = (event) => {
    const last = TECHNOLOGIES.length - 1;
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

  const group = TECHNOLOGIES[active];

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Technology"
          title="Technologies we work with"
          description="Established, well-supported tools that keep your software fast, secure and maintainable for years."
        />

        <div
          role="tablist"
          aria-label="Technology categories"
          onKeyDown={onKeyDown}
          className="mx-auto mt-10 flex max-w-full gap-1 overflow-x-auto rounded-xl border border-line bg-surface p-1 sm:mt-12 sm:w-fit"
        >
          {TECHNOLOGIES.map((item, idx) => {
            const selected = idx === active;
            return (
              <button
                key={item.group}
                ref={(el) => (tabRefs.current[idx] = el)}
                type="button"
                role="tab"
                id={`${baseId}-tab-${idx}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(idx)}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors",
                  selected ? "bg-navy text-white shadow-sm" : "text-body hover:text-ink"
                )}
              >
                {item.group}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active}`}
          className="mx-auto mt-8 max-w-4xl"
        >
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {group.items.map((tech) => (
              <li
                key={tech}
                className="flex h-20 items-center justify-center rounded-xl border border-line bg-white px-3 text-center font-semibold text-ink shadow-[0_8px_24px_-20px_rgba(11,22,56,0.4)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
