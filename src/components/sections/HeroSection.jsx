import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { COMPANY_INFO } from "@/data/company";

const START_STEPS = [
  {
    title: "Tell us what you need",
    body: "Share your idea or requirements by phone, email or our contact form.",
  },
  {
    title: "Consultation call",
    body: "We discuss your goals, scope and the technical options with you.",
  },
  {
    title: "Written proposal",
    body: "You receive a clear scope, timeline and cost before any work starts.",
  },
];

const HIGHLIGHTS = [
  "Web and mobile applications",
  "Cloud and DevOps",
  "AI integration",
  "Testing and support",
];

export function HeroSection() {
  return (
    <section className="relative border-b border-line bg-gradient-to-b from-surface to-white">
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold text-brand">
            Software development company in Ahmedabad
          </p>
          <h1 className="mt-3 text-[2.1rem] font-bold leading-[1.15] tracking-tight text-ink sm:text-5xl sm:leading-[1.1] lg:text-[3.4rem]">
            Web, mobile and cloud solutions for growing businesses
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-body sm:text-lg sm:leading-8">
            {COMPANY_INFO.name} designs, develops and maintains custom software
            for companies in India and abroad, from the first plan through
            launch and ongoing support.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Discuss your project
              <Icon name="arrow" className="h-4 w-4" />
            </Button>
            <Button href="/services" variant="outline" size="lg">
              View our services
            </Button>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-3 text-sm font-medium text-ink min-[420px]:grid-cols-2 sm:max-w-lg">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <Icon name="tick" className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5">
          <div className="mx-auto max-w-xl rounded-2xl border border-line bg-white p-6 shadow-[0_20px_50px_-24px_rgba(11,22,56,0.18)] sm:p-8 lg:max-w-none">
            <h2 className="text-lg font-semibold text-ink">
              Starting a project with us
            </h2>
            <ol className="mt-6 space-y-6">
              {START_STEPS.map((step, idx) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{step.title}</p>
                    <p className="mt-1 text-sm leading-6 text-body">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-7 grid gap-3 border-t border-line pt-6 text-sm">
              <a
                href={`tel:${COMPANY_INFO.phoneHref}`}
                className="flex items-center gap-3 font-medium text-ink transition-colors hover:text-brand"
              >
                <Icon name="phone" className="h-[18px] w-[18px] text-brand" />
                {COMPANY_INFO.phone}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3 break-all font-medium text-ink transition-colors hover:text-brand"
              >
                <Icon name="mail" className="h-[18px] w-[18px] text-brand" />
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </aside>
      </Container>
    </section>
  );
}
