"use client";

import { useMemo, useState } from "react";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { TiltCard3D } from "@/components/animations/TiltCard3D";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CASE_STUDIES } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const INDUSTRIES = ["All", "Supply Chain", "Healthcare", "FinTech", "Climate & Ag"];

const TONE_BACKGROUNDS = {
  sage: "bg-gradient-to-br from-[#f4f6ff] to-[#ffffff]",
  clay: "bg-gradient-to-br from-[#eef2ff] to-[#ffffff]",
  sand: "bg-gradient-to-br from-[#f7f8ff] to-[#ffffff]",
};

export function CaseStudiesSection() {
  const [selectedIndustry, setSelectedIndustry] = useState("All");

  const filtered = useMemo(() => {
    if (selectedIndustry === "All") return CASE_STUDIES;
    return CASE_STUDIES.filter((item) => item.industry === selectedIndustry);
  }, [selectedIndustry]);

  return (
    <section className="py-14 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Real outcomes, not vanity decks"
            description="A look at how we help product teams untangle complexity and ship software people genuinely enjoy using."
          />

          <div
            role="tablist"
            aria-label="Filter case studies by industry"
            className="flex flex-wrap gap-2"
          >
            {INDUSTRIES.map((industry) => {
              const active = selectedIndustry === industry;
              return (
                <button
                  key={industry}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIndustry(industry)}
                  className={cn(
                    "rounded-full px-4 py-2.5 text-xs font-medium transition-all duration-300 sm:py-2",
                    active
                      ? "bg-[var(--accent-forest)] text-[#FAF8F4] shadow-sm scale-[1.03]"
                      : "border border-[var(--border-warm)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--accent-forest)] hover:text-[var(--ink-primary)]"
                  )}
                >
                  {industry}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <RevealOnScroll
              key={project.id}
              variant="scale-rotate"
              delayMs={idx * 80}
            >
              <TiltCard3D maxTiltDeg={5} className="h-full">
                <article
                  className={cn(
                    "flex h-full flex-col justify-between rounded-3xl border border-[var(--border-warm)] p-5 sm:p-7 shadow-[0_8px_32px_-16px_rgba(30,36,33,0.12)] transition-all duration-300 hover:border-[var(--accent-forest)]/45",
                    TONE_BACKGROUNDS[project.paletteTone]
                  )}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                      <Badge
                        tone={project.paletteTone === "clay" ? "clay" : "sage"}
                        className="whitespace-nowrap"
                      >
                        {project.industry}
                      </Badge>
                      <span className="font-mono text-xs text-[var(--ink-muted)]">
                        {project.client} · {project.year}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-medium sm:text-2xl text-[var(--ink-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>

                    <div className="mt-5 grid gap-3 rounded-2xl border border-[var(--border-warm)]/80 bg-[var(--bg-elevated)]/85 p-3.5 text-xs leading-relaxed sm:p-4">
                      <div>
                        <span className="font-mono font-semibold text-[var(--ink-muted)]">
                          CHALLENGE:{" "}
                        </span>
                        <span className="text-[var(--ink-secondary)]">
                          {project.challenge}
                        </span>
                      </div>
                      <div>
                        <span className="font-mono font-semibold text-[var(--accent-forest)]">
                          OUTCOME:{" "}
                        </span>
                        <span className="text-[var(--ink-primary)]">
                          {project.outcome}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-warm)] pt-4">
                    <span className="font-serif text-base font-medium text-[var(--accent-clay)]">
                      {project.impactMetric}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </TiltCard3D>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
