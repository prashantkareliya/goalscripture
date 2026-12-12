import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { Badge } from "@/components/ui/Badge";

export const metadata = {
  title: "Portfolio",
  description: "Case studies across supply chain, healthcare, fintech, and climate.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="pt-10 pb-0 sm:pt-16 sm:pb-4">
        <Container>
          <RevealOnScroll variant="up" className="max-w-2xl">
            <Badge tone="clay">Case Studies</Badge>
            <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-5xl">
              Work we are proud to put our name on
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
              Filter by industry to see how we approach architecture, interface
              craft, and measurable business outcomes.
            </p>
          </RevealOnScroll>
        </Container>
      </section>

      <CaseStudiesSection />
      <TestimonialsSection />
      <CtaBanner />
    </>
  );
}
