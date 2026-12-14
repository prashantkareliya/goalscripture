import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/data/company";

export function ProcessTimeline() {
  return (
    <section id="process" className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="How we work"
          title="A clear process from idea to launch"
          description="Every project follows the same four stages, so you always know what is happening and what comes next."
        />

        <ol className="relative mt-12 grid gap-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Connecting line behind the step numbers (desktop) */}
          <span
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 bg-gradient-to-r from-brand/20 via-brand/50 to-brand/20 lg:block"
          />
          {PROCESS_STEPS.map((item, idx) => (
            <RevealOnScroll
              key={item.step}
              as="li"
              delayMs={idx * 80}
              className="relative flex flex-col items-center text-center"
            >
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand text-lg font-bold text-white shadow-[0_10px_24px_-10px_rgba(59,76,240,0.8)] ring-8 ring-white">
                {item.step}
              </span>
              <h3 className="mt-6 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 max-w-xs text-[0.95rem] leading-7 text-body">
                {item.description}
              </p>
            </RevealOnScroll>
          ))}
        </ol>
      </Container>
    </section>
  );
}
