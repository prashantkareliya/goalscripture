import Link from "next/link";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/data/services";

export function ServicesOverview() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title="Services"
            description="End-to-end software development, from planning and design to deployment and maintenance."
          />
          <Button href="/services" variant="outline" className="self-start md:self-auto">
            All services
            <Icon name="arrow" className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <RevealOnScroll key={service.slug} delayMs={(idx % 4) * 60}>
              <Link
                href={`/services#${service.slug}`}
                className="group flex h-full flex-col rounded-xl border border-line bg-white p-6 transition-[border-color,box-shadow] duration-200 hover:border-brand/40 hover:shadow-[0_12px_32px_-18px_rgba(11,22,56,0.25)]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon name={service.icon} className="h-[22px] w-[22px]" />
                </span>
                <h3 className="mt-5 text-[1.05rem] font-semibold leading-snug text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-body">
                  {service.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                  Learn more
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
