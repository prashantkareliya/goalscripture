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
    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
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
              <Card className="mt-8 space-y-4 bg-[var(--bg-surface)]">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    Direct Email
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                    {COMPANY_INFO.email}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                    Studio Base
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--ink-primary)]">
                    {COMPANY_INFO.location}
                  </p>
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
