import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/data/company";

export function ProcessTimeline() {
  return (
    <section id="process" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title="A clear process from idea to launch"
          description="Every project follows the same four stages, so you always know what is happening and what comes next."
        />

        <ol className="mt-10 grid gap-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PROCESS_STEPS.map((item, idx) => (
            <RevealOnScroll
              key={item.step}
              as="li"
              delayMs={idx * 60}
              className="relative border-t-2 border-line pt-6"
            >
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 left-0 h-0.5 w-12 bg-brand"
                />
                <p className="text-sm font-semibold text-brand">
                  Step {item.step}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-7 text-body">
                  {item.description}
                </p>
            </RevealOnScroll>
          ))}
        </ol>
      </Container>
    </section>
  );
}
