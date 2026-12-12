import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { MetricsSection } from "@/components/sections/MetricsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export const metadata = {
  title: "About",
  description:
    "Meet the senior engineers and designers behind GoalScripture Technologies.",
};

const PRINCIPLES = [
  {
    title: "Architecture Built to Scale",
    body: "We design modular web platforms and cloud systems that stay fast, predictable, and easy to extend as your business grows.",
  },
  {
    title: "Security & Reliability First",
    body: "Zero-trust access controls, automated testing, and 24/7 observability are baked into every release from day one.",
  },
  {
    title: "Full Ownership, Zero Lock-In",
    body: "You own every repository, cloud account, and runbook—giving your internal team complete long-term independence.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-10 pb-6 sm:pt-16 sm:pb-10">
        <Container>
          <RevealOnScroll variant="up" className="max-w-3xl">
            <Badge tone="sage">Founded 2019</Badge>
            <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-5xl">
              An independent studio built by senior builders
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              GoalScripture Technologies started with a simple frustration: too
              many IT consultancies optimize for billable hours instead of clean,
              maintainable software. We stay intentionally small so every client
              works directly with principal-level talent.
            </p>
          </RevealOnScroll>

          <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item, idx) => (
              <RevealOnScroll key={item.title} variant="tilt-up" delayMs={idx * 90}>
                <Card className="h-full">
                  <p className="font-mono text-xs font-semibold text-[var(--accent-clay)]">
                    0{idx + 1}
                  </p>
                  <h2 className="mt-3 font-serif text-xl font-medium text-[var(--ink-primary)]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.body}
                  </p>
                </Card>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      <MetricsSection />
      <TeamSection />
      <CtaBanner />
    </>
  );
}
