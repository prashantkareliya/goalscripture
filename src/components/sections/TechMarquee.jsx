import { MarqueeTrack } from "@/components/animations/MarqueeTrack";
import { Container } from "@/components/layout/Container";
import { TECH_STACK_MARQUEE } from "@/data/company";

export function TechMarquee() {
  return (
    <section className="border-y border-[var(--border-warm)] bg-[var(--bg-surface)]/70 py-6">
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <p className="shrink-0 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            Core Craft
          </p>
          <MarqueeTrack items={TECH_STACK_MARQUEE} className="w-full" />
        </div>
      </Container>
    </section>
  );
}
