import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { Badge } from "@/components/ui/Badge";

export const metadata = {
  title: "Services",
  description:
    "Product engineering, cloud platform ops, applied AI, cybersecurity, and design systems.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-10 pb-0 sm:pt-16 sm:pb-6">
        <Container>
          <RevealOnScroll variant="up" className="max-w-2xl">
            <Badge tone="sage">Our Services</Badge>
            <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-5xl">
              Focused engineering teams for critical software
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Whether you need a greenfield Next.js application or a calm cloud
              migration, we embed directly with your product and engineering
              leaders.
            </p>
          </RevealOnScroll>
        </Container>
      </section>

      <ServicesShowcase />
      <ProcessTimeline />
      <CtaBanner />
    </>
  );
}
