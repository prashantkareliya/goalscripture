import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ENGAGEMENT_MODELS } from "@/data/company";

export function EngagementModels() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Ways to work with us"
          title="Flexible engagement models"
          description="Choose the arrangement that suits your project and budget. We help you pick the right one during the consultation."
        />

        <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-3">
          {ENGAGEMENT_MODELS.map((model, idx) => (
            <RevealOnScroll key={model.title} delayMs={idx * 60}>
              <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_40px_-24px_rgba(11,22,56,0.35)] sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon name={model.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink">{model.title}</h3>
                <p className="mt-1.5 text-sm font-medium text-brand">
                  Best for: {model.bestFor}
                </p>
                <ul className="mt-5 flex-1 space-y-3 border-t border-line pt-5">
                  {model.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[0.95rem] leading-6 text-body">
                      <Icon name="tick" className="mt-0.5 h-5 w-5 text-brand" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Button href="/contact" variant="outline" className="mt-7 w-full">
                  Discuss this option
                </Button>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
