"use client";

import { useMemo, useState } from "react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { TiltCard3D } from "@/components/animations/TiltCard3D";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/data/services";
import { cn } from "@/lib/cn";

const CATEGORIES = [
  "All",
  "Engineering",
  "Cloud & Security",
  "AI & Data",
  "Design & QA",
];

export function ServicesShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredServices = useMemo(() => {
    if (activeCategory === "All") return SERVICES;
    return SERVICES.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="py-14 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title="Eight specialized practices, one cohesive team"
            description="Every engagement is led by senior engineers who care equally about user experience, clean structure, and long-term maintainability."
          />

          <div
            role="tablist"
            aria-label="Filter services by practice area"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "rounded-full px-4 py-2.5 text-xs font-medium transition-all duration-300 sm:py-2",
                    active
                      ? "scale-[1.03] bg-[var(--accent-forest)] text-[#FAF8F4] shadow-sm"
                      : "border border-[var(--border-warm)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--accent-forest)] hover:text-[var(--ink-primary)]"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {filteredServices.map((service, idx) => (
            <RevealOnScroll
              key={service.id}
              variant={idx % 2 === 0 ? "left" : "right"}
              delayMs={idx * 70}
            >
              <TiltCard3D maxTiltDeg={5} className="h-full">
                <Card className="flex h-full flex-col justify-between hover:border-[var(--accent-forest)]/45">
                  <div id={service.slug}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <Badge
                          tone={
                            service.accent === "clay"
                              ? "clay"
                              : service.accent === "pine"
                              ? "pine"
                              : "sage"
                          }
                        >
                          {service.turnaround}
                        </Badge>
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                          {service.category}
                        </span>
                      </div>
                      <span className="mt-1 shrink-0 font-mono text-xs text-[var(--ink-muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-medium sm:text-2xl text-[var(--ink-primary)]">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[var(--accent-forest)]">
                      {service.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[var(--border-warm)] pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--ink-primary)]"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-clay)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 pt-2">
                    {service.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[var(--bg-surface)] px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              </TiltCard3D>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
