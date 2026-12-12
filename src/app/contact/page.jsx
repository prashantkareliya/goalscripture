import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { COMPANY_INFO } from "@/data/company";

export const metadata = {
  title: "Contact",
  description:
    "Start a software or cloud project with GoalScripture Technologies.",
};

export default function ContactPage() {
  return (
    <section className="py-10 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <RevealOnScroll variant="up">
              <Badge tone="sage">Start a Conversation</Badge>
              <h1 className="mt-5 font-serif text-4xl font-medium tracking-tight text-[var(--ink-primary)] sm:text-5xl">
                Tell us what you are building
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                Share a few details about your goals, timeline, and stack. A
                principal architect will review your note and respond within one
                business day.
              </p>
            </RevealOnScroll>

            <RevealOnScroll variant="up" delayMs={120}>
              <Card className="mt-8 grid gap-4 bg-[var(--bg-surface)] sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="mt-1 block break-all text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent-forest)]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    Phone
                  </p>
                  <a
                    href={`tel:${COMPANY_INFO.phoneHref}`}
                    className="mt-1 block whitespace-nowrap text-sm font-medium text-[var(--ink-primary)] hover:text-[var(--accent-forest)]"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    Studio Address
                  </p>
                  <address className="mt-1 text-sm font-medium not-italic leading-relaxed text-[var(--ink-primary)]">
                    {COMPANY_INFO.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </Card>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-7">
            <RevealOnScroll variant="scale-rotate" delayMs={140}>
              <ContactForm />
            </RevealOnScroll>
          </div>
        </div>
      </Container>
    </section>
  );
}
