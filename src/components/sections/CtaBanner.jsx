import { CursorSpotlight } from "@/components/animations/CursorSpotlight";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export function CtaBanner() {
  return (
    <section className="pb-24 pt-8">
      <Container>
        <RevealOnScroll variant="scale-rotate">
          <CursorSpotlight
            tone="clay"
            className="rounded-[2.25rem] border border-[var(--border-warm)] bg-[var(--bg-surface)] px-6 py-14 sm:px-14 sm:py-16"
          >
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-clay)]">
                  Ready When You Are
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                  Have a product roadmap that needs steady hands?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                  Tell us what you are building. We will reply within one
                  business day with a candid architectural perspective.
                </p>
              </div>

              <MagneticButton strength={18}>
                <Button href="/contact" size="lg">
                  Request a Proposal
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Button>
              </MagneticButton>
            </div>
          </CursorSpotlight>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
