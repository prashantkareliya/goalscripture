import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { COMPANY_INFO, FAQS } from "@/data/company";

/** FAQ accordion built on <details>, so it works without JavaScript. */
export function FaqSection() {
  return (
    <section className="border-t border-line bg-surface py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Can’t find what you are looking for? Call or email us and we will answer any question."
          />
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button href={`tel:${COMPANY_INFO.phoneHref}`}>
              <Icon name="phone" className="h-4 w-4" />
              Call us
            </Button>
            <Button href="/contact" variant="outline">
              Send a message
            </Button>
          </div>
        </div>

        <div className="space-y-3 lg:col-span-8">
          {FAQS.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx === 0}
              className="group rounded-xl border border-line bg-white open:border-brand/30 open:shadow-[0_12px_32px_-22px_rgba(11,22,56,0.35)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-ink sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand transition-transform duration-200 group-open:rotate-45">
                  <Icon name="plus" className="h-4 w-4" />
                </span>
              </summary>
              <p className="px-5 pb-5 text-[0.95rem] leading-7 text-body sm:px-6">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
