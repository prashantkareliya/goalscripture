import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/data/company";

export function TestimonialsSection() {
  return (
    <section className="py-14 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Client Voices"
          title="Trusted by engineering & product leaders"
          align="center"
        />

        {/* Three columns are too narrow for the serif quotes on tablets, so
            they stack until lg; capped width keeps lines readable meanwhile. */}
        <div className="mx-auto mt-8 grid max-w-2xl gap-5 sm:mt-12 sm:gap-6 lg:max-w-none lg:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <RevealOnScroll key={item.id} variant="up" delayMs={idx * 100}>
              <Card className="flex h-full flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                <p className="font-serif text-base leading-relaxed sm:text-lg text-[var(--ink-primary)]">
                  “{item.quote}”
                </p>

                <div className="mt-6 border-t border-[var(--border-warm)] pt-4">
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {item.role}, {item.company}
                  </p>
                </div>
              </Card>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
