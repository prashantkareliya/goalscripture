import { CounterRoll } from "@/components/animations/CounterRoll";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { COMPANY_METRICS } from "@/data/company";

export function MetricsSection() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COMPANY_METRICS.map((metric, idx) => (
            <RevealOnScroll
              key={metric.id}
              variant="tilt-up"
              delayMs={idx * 90}
            >
              <div className="h-full rounded-3xl border border-[var(--border-warm)] bg-[var(--bg-elevated)] p-6 transition-transform duration-300 hover:-translate-y-1">
                <p className="font-serif text-4xl font-medium text-[var(--accent-forest)]">
                  <CounterRoll target={metric.value} suffix={metric.suffix} />
                </p>
                <p className="mt-2 text-sm font-semibold text-[var(--ink-primary)]">
                  {metric.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {metric.detail}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
