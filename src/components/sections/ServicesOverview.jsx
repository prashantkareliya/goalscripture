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
                // On hover the card fills with navy, like the reference sites.
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white p-6 transition-[background-color,border-color,box-shadow] duration-300 hover:border-navy hover:bg-navy hover:shadow-[0_20px_40px_-20px_rgba(11,22,56,0.6)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon name={service.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-[1.05rem] font-semibold leading-snug text-ink transition-colors duration-300 group-hover:text-white">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-body transition-colors duration-300 group-hover:text-white/70">
                  {service.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors duration-300 group-hover:text-brand-light">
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
