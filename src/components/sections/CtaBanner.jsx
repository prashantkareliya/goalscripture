import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { COMPANY_INFO } from "@/data/company";

export function CtaBanner() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-navy px-6 py-10 sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand/25 blur-3xl"
          />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                Have a project in mind?
              </h2>
              <p className="mt-3 text-base leading-7 text-white/70">
                Tell us about it. We will get back to you to discuss your
                requirements and the next steps.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Button href="/contact" variant="light" size="lg">
                Contact us
                <Icon name="arrow" className="h-4 w-4" />
              </Button>
              <Button
                href={`tel:${COMPANY_INFO.phoneHref}`}
                variant="ghostLight"
                size="lg"
              >
                <Icon name="phone" className="h-4 w-4" />
                {COMPANY_INFO.phone}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
