import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REASONS } from "@/data/company";

export function ReasonsSection() {
  return (
    <section className="border-y border-line bg-surface py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Why GoalScripture"
              title="A dependable technology partner"
              description="We are a small team on purpose. That keeps communication simple and puts experienced people on every project."
            />
          </div>

          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {REASONS.map((reason, idx) => (
              <RevealOnScroll key={reason.title} delayMs={(idx % 2) * 60}>
                <div className="flex gap-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                    <Icon name="tick" className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-ink">{reason.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-7 text-body">
                      {reason.body}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
